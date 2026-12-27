import type { Handler } from '@netlify/functions';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import {
    ensureFirebaseAdmin,
    verifyBearerToken,
    getUserRole,
} from './_lib/firebase-admin';

const FIRESTORE_BATCH_LIMIT = 450;

export const handler: Handler = async (event) => {
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: JSON.stringify({ error: 'Method Not Allowed' }) };
    }

    if (!ensureFirebaseAdmin()) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Configuración de servidor incompleta' }),
        };
    }

    try {
        const caller = await verifyBearerToken(event);
        if (!caller) {
            return { statusCode: 401, body: JSON.stringify({ error: 'No autorizado: Falta token' }) };
        }

        const callerRole = await getUserRole(caller.uid);
        if (callerRole !== 'administrator') {
            return { statusCode: 403, body: JSON.stringify({ error: 'Prohibido: Requiere rol de administrador.' }) };
        }

        let payload: any;
        try {
            payload = JSON.parse(event.body || '{}');
        } catch {
            return { statusCode: 400, body: JSON.stringify({ error: 'JSON inválido' }) };
        }

        // Always protect the calling administrator UID so they can never lock themselves out
        const protectedUids = new Set<string>([caller.uid]);
        if (typeof payload.exceptUid === 'string' && payload.exceptUid.trim()) {
            protectedUids.add(payload.exceptUid.trim());
        }

        // 1. Delete from Firebase Auth with full pagination
        const auth = getAuth();
        let deletedAuthCount = 0;
        let nextPageToken: string | undefined = undefined;

        do {
            const page = await auth.listUsers(1000, nextPageToken);
            const uidsToDelete = page.users
                .filter((user) => !protectedUids.has(user.uid))
                .map((user) => user.uid);

            if (uidsToDelete.length > 0) {
                const res = await auth.deleteUsers(uidsToDelete);
                deletedAuthCount += res.successCount;
            }
            nextPageToken = page.pageToken;
        } while (nextPageToken);

        // 2. Delete from Firestore in safe chunks (< 500 writes per batch)
        const db = getFirestore();
        const usersSnapshot = await db.collection('users').get();
        const docsToDelete = usersSnapshot.docs.filter((docSnap) => !protectedUids.has(docSnap.id));

        for (let i = 0; i < docsToDelete.length; i += FIRESTORE_BATCH_LIMIT) {
            const chunk = docsToDelete.slice(i, i + FIRESTORE_BATCH_LIMIT);
            const batch = db.batch();
            chunk.forEach((docSnap) => batch.delete(docSnap.ref));
            await batch.commit();
        }

        return {
            statusCode: 200,
            body: JSON.stringify({
                message: 'Limpieza de usuarios completada.',
                deletedAuth: deletedAuthCount,
                deletedFirestore: docsToDelete.length,
            }),
        };
    } catch (error: any) {
        console.error('❌ [DeleteUsersWorker] Error:', error?.code || error?.message || error);
        if (error?.code && String(error.code).startsWith('auth/')) {
            return { statusCode: 401, body: JSON.stringify({ error: 'Token de autenticación inválido.' }) };
        }
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Error interno al limpiar usuarios.' }),
        };
    }
};
