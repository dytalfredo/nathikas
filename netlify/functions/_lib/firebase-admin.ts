import type { HandlerEvent } from '@netlify/functions';
import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { readFileSync, existsSync } from 'fs';
import { resolve } from 'path';

export const STAFF_ROLES = ['administrator', 'asistente', 'vendedor', 'puntoDeVenta'] as const;
export type StaffRole = (typeof STAFF_ROLES)[number];

let initAttempted = false;

export function ensureFirebaseAdmin(): boolean {
    if (getApps().length > 0) return true;
    if (initAttempted) return false;
    initAttempted = true;

    try {
        let serviceAccount: any;
        if (process.env.FIREBASE_SERVICE_ACCOUNT) {
            try {
                serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
            } catch {
                console.error('❌ [FirebaseAdmin] Error parsing FIREBASE_SERVICE_ACCOUNT env var');
            }
        }

        // Local dev fallback only (never rely on local file in Netlify production)
        if (!serviceAccount && process.env.NETLIFY !== 'true') {
            try {
                const localPath = resolve('./service-account.json');
                if (existsSync(localPath)) {
                    serviceAccount = JSON.parse(readFileSync(localPath, 'utf-8'));
                }
            } catch {
                console.error('❌ [FirebaseAdmin] Error reading local service-account.json');
            }
        }

        if (!serviceAccount) {
            console.warn('⚠️ [FirebaseAdmin] Missing FIREBASE_SERVICE_ACCOUNT configuration.');
            return false;
        }

        if (typeof serviceAccount.private_key === 'string') {
            serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, '\n');
        }

        initializeApp({ credential: cert(serviceAccount) });
        return true;
    } catch (err) {
        console.error('❌ [FirebaseAdmin] Initialization error:', err);
        return false;
    }
}

export async function verifyBearerToken(event: HandlerEvent): Promise<{ uid: string; email?: string } | null> {
    const authHeader = event.headers.authorization || event.headers.Authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return null;
    }

    const idToken = authHeader.slice('Bearer '.length).trim();
    if (!idToken) return null;

    const decoded = await getAuth().verifyIdToken(idToken);
    return { uid: decoded.uid, email: decoded.email };
}

export async function getUserRole(uid: string): Promise<string | null> {
    const doc = await getFirestore().collection('users').doc(uid).get();
    if (!doc.exists) return null;
    const role = doc.data()?.role;
    return typeof role === 'string' ? role : null;
}

export function isStaffRole(role: string | null): role is StaffRole {
    return role !== null && (STAFF_ROLES as readonly string[]).includes(role);
}
