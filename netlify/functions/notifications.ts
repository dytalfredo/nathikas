import type { Handler } from '@netlify/functions';
import {
    ensureFirebaseAdmin,
    verifyBearerToken,
    getUserRole,
    isStaffRole,
} from './_lib/firebase-admin';
import {
    isValidEmail,
    isAllowedStatus,
    sendOrderNotification,
} from './_lib/notification-sender';

export const handler: Handler = async (event) => {
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: JSON.stringify({ error: 'Método no permitido' }) };
    }

    if (!ensureFirebaseAdmin()) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Configuración de servidor incompleta' }),
        };
    }

    try {
        // Strict Staff Authentication: only authenticated staff can trigger notifications via HTTP
        const caller = await verifyBearerToken(event);
        if (!caller) {
            return { statusCode: 401, body: JSON.stringify({ error: 'No autorizado: Falta token' }) };
        }

        const role = await getUserRole(caller.uid);
        if (!isStaffRole(role)) {
            return { statusCode: 403, body: JSON.stringify({ error: 'Prohibido: Requiere rol de staff' }) };
        }

        let payload: any;
        try {
            payload = JSON.parse(event.body || '{}');
        } catch {
            return { statusCode: 400, body: JSON.stringify({ error: 'JSON inválido' }) };
        }

        const { to, userName, orderId, customerId, status, reason, trackingNumber, shippingMethod } = payload;

        if (!isValidEmail(to)) {
            return { statusCode: 400, body: JSON.stringify({ error: 'Correo de destino inválido' }) };
        }

        if (!isAllowedStatus(status)) {
            return { statusCode: 400, body: JSON.stringify({ error: 'Estado de pedido inválido' }) };
        }

        const safeOrderId = typeof orderId === 'string' ? orderId.slice(0, 64) : '';
        const safeCustomerId =
            typeof customerId === 'string' && /^[a-zA-Z0-9_-]{1,128}$/.test(customerId)
                ? customerId
                : undefined;

        const results = await sendOrderNotification({
            to,
            userName: typeof userName === 'string' ? userName : undefined,
            orderId: safeOrderId,
            customerId: safeCustomerId,
            status,
            reason: typeof reason === 'string' ? reason : undefined,
            trackingNumber: typeof trackingNumber === 'string' ? trackingNumber : undefined,
            shippingMethod: typeof shippingMethod === 'string' ? shippingMethod : undefined,
        });

        return {
            statusCode: 200,
            body: JSON.stringify({ message: 'Proceso de notificación completado', results }),
        };
    } catch (error: any) {
        console.error('[NotificationWorker] Error:', error?.code || error?.message || error);
        if (error?.code && String(error.code).startsWith('auth/')) {
            return { statusCode: 401, body: JSON.stringify({ error: 'Token de autenticación inválido' }) };
        }
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Error interno al procesar la notificación' }),
        };
    }
};
