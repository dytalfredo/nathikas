import type { Handler } from '@netlify/functions';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import {
    ensureFirebaseAdmin,
    verifyBearerToken,
    getUserRole,
    STAFF_ROLES,
} from './_lib/firebase-admin';
import { isValidEmail } from './_lib/notification-sender';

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

    let createdUid: string | null = null;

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

        const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
        const password = typeof payload.password === 'string' ? payload.password : '';
        const role = typeof payload.role === 'string' ? payload.role.trim() : '';
        const name = typeof payload.name === 'string' ? payload.name.trim().slice(0, 120) : '';
        const pickupId = typeof payload.pickupId === 'string' ? payload.pickupId.trim().slice(0, 128) : '';

        if (!isValidEmail(email)) {
            return { statusCode: 400, body: JSON.stringify({ error: 'Correo electrónico inválido.' }) };
        }
        if (password.length < 6 || password.length > 128) {
            return { statusCode: 400, body: JSON.stringify({ error: 'La contraseña debe tener entre 6 y 128 caracteres.' }) };
        }
        if (!(STAFF_ROLES as readonly string[]).includes(role)) {
            return { statusCode: 400, body: JSON.stringify({ error: 'Rol de usuario no permitido.' }) };
        }

        const auth = getAuth();
        const userRecord = await auth.createUser({
            email,
            password,
            displayName: name || email.split('@')[0],
        });
        createdUid = userRecord.uid;

        const userData: Record<string, any> = {
            email,
            role,
            name: name || email.split('@')[0],
            createdAt: FieldValue.serverTimestamp(),
            isAnonymous: false,
        };

        if (role === 'puntoDeVenta' && pickupId) {
            userData.pickupId = pickupId;
        }

        await getFirestore().collection('users').doc(userRecord.uid).set(userData);

        return {
            statusCode: 200,
            body: JSON.stringify({
                message: 'Usuario creado exitosamente',
                uid: userRecord.uid,
                email: userRecord.email,
            }),
        };
    } catch (error: any) {
        // Roll back orphaned Auth user if Firestore profile creation failed
        if (createdUid) {
            await getAuth().deleteUser(createdUid).catch(() => undefined);
        }

        console.error('❌ [CreateUserWorker] Error:', error?.code || error?.message || error);

        let status = 500;
        let errorMessage = 'Error interno al crear usuario.';
        if (error?.code === 'auth/email-already-exists') {
            status = 409;
            errorMessage = 'El correo electrónico ya está en uso por otro usuario.';
        } else if (error?.code === 'auth/invalid-password') {
            status = 400;
            errorMessage = 'La contraseña debe tener al menos 6 caracteres.';
        } else if (error?.code && String(error.code).startsWith('auth/')) {
            status = 401;
            errorMessage = 'Token de autenticación inválido.';
        }

        return {
            statusCode: status,
            body: JSON.stringify({ error: errorMessage }),
        };
    }
};
