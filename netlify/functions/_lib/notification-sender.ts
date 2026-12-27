import nodemailer from 'nodemailer';
import { getFirestore } from 'firebase-admin/firestore';
import { getMessaging } from 'firebase-admin/messaging';
import { getApps } from 'firebase-admin/app';

export const ALLOWED_NOTIFICATION_STATUSES = [
    'pendiente',
    'pagado',
    'despachado',
    'entregado',
    'cancelado',
] as const;

export type NotificationStatus = (typeof ALLOWED_NOTIFICATION_STATUSES)[number];

export interface OrderNotificationPayload {
    to: string;
    userName?: string;
    orderId?: string;
    customerId?: string;
    status: NotificationStatus;
    reason?: string;
    trackingNumber?: string;
    shippingMethod?: string;
}

const SUPPORT_WHATSAPP = '584128919386';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: unknown): value is string {
    return typeof value === 'string' && value.length <= 254 && EMAIL_REGEX.test(value.trim());
}

export function isAllowedStatus(value: unknown): value is NotificationStatus {
    return typeof value === 'string' && (ALLOWED_NOTIFICATION_STATUSES as readonly string[]).includes(value);
}

export function escapeHtml(value: unknown): string {
    if (value === null || value === undefined) return '';
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

export async function sendOrderNotification(payload: OrderNotificationPayload) {
    const to = payload.to.trim();
    const safeName = escapeHtml((payload.userName || 'Cliente').slice(0, 120));
    const shortId = escapeHtml((payload.orderId || '').slice(0, 8));
    const safeStatus = escapeHtml(payload.status);
    const safeReason = escapeHtml((payload.reason || 'No especificado').slice(0, 500));
    const safeTracking = escapeHtml((payload.trackingNumber || '').slice(0, 120));
    const safeShipping = escapeHtml((payload.shippingMethod || 'Transporte Privado').slice(0, 120));

    let htmlContent = '';

    if (payload.status === 'pendiente') {
        htmlContent = `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 4px solid #F2A900; border-radius: 20px; overflow: hidden; background-color: #FDF6E3;">
              <div style="background-color: #F2A900; padding: 20px; text-align: center;">
                <h1 style="color: #3E2723; margin: 10px 0; font-size: 24px;">Nathikas</h1>
              </div>
              <div style="padding: 30px; color: #3E2723;">
                <h2 style="color: #D91A2A;">¡Pedido Recibido!</h2>
                <p>Hola <strong>${safeName}</strong>,</p>
                <p>Hemos recibido tu pedido <strong>#${shortId}</strong> exitosamente.</p>
                <p>En este momento nuestro equipo está verificando tu pago y los detalles de tu orden. Te avisaremos apenas comience la preparación.</p>
                <div style="margin-top: 30px; border-top: 1px solid #E6D9B8; padding-top: 20px; font-size: 12px; color: #7D6B5D; text-align: center;">
                  Nathikas - Spicy Gummies &amp; Chamoy.
                </div>
              </div>
            </div>
        `;
    } else if (payload.status === 'pagado') {
        htmlContent = `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 4px solid #F2A900; border-radius: 20px; overflow: hidden; background-color: #FDF6E3;">
              <div style="background-color: #D91A2A; padding: 20px; text-align: center;">
                <h1 style="color: white; margin: 10px 0; font-size: 24px;">Nathikas</h1>
              </div>
              <div style="padding: 30px; color: #3E2723;">
                <h2 style="color: #D91A2A;">¡Pago Verificado!</h2>
                <p>Hola <strong>${safeName}</strong>,</p>
                <p>Hemos verificado tu pago para el pedido <strong>#${shortId}</strong>.</p>
                <p>Estamos preparando tus gomitas para que salgan lo antes posible. ¡Gracias por tu compra!</p>
                <div style="margin-top: 30px; border-top: 1px solid #E6D9B8; padding-top: 20px; font-size: 12px; color: #7D6B5D; text-align: center;">
                  Nathikas - Spicy Gummies &amp; Chamoy.
                </div>
              </div>
            </div>
        `;
    } else if (payload.status === 'despachado') {
        htmlContent = `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 4px solid #F2A900; border-radius: 20px; overflow: hidden; background-color: #FDF6E3;">
              <div style="background-color: #D91A2A; padding: 20px; text-align: center;">
                <h1 style="color: white; margin: 10px 0; font-size: 24px;">Nathikas</h1>
              </div>
              <div style="padding: 30px; color: #3E2723;">
                <h2 style="color: #F2A900;">¡Tu pedido va en camino!</h2>
                <p>Hola <strong>${safeName}</strong>,</p>
                <p>Tu pedido <strong>#${shortId}</strong> ha sido despachado hoy.</p>
                ${safeTracking ? `
                <div style="background-color: white; padding: 15px; border-radius: 10px; margin: 20px 0; border: 2px dashed #D91A2A;">
                    <p style="margin: 0; font-size: 14px; color: #7D6B5D; font-weight: bold;">EMPRESA DE ENVÍO:</p>
                    <p style="margin: 5px 0 15px 0; font-size: 18px; font-weight: bold; color: #D91A2A; text-transform: uppercase;">${safeShipping}</p>
                    <p style="margin: 0; font-size: 14px; color: #7D6B5D; font-weight: bold;">NÚMERO DE GUÍA / TRACKING:</p>
                    <p style="margin: 5px 0 0 0; font-size: 20px; font-family: monospace; color: #3E2723; letter-spacing: 2px;">${safeTracking}</p>
                </div>
                ` : '<p>Pronto recibirás la guía de seguimiento por WhatsApp.</p>'}
                <p>Gracias por preferirnos.</p>
                <div style="margin-top: 30px; border-top: 1px solid #E6D9B8; padding-top: 20px; font-size: 12px; color: #7D6B5D; text-align: center;">
                  Nathikas - Spicy Gummies &amp; Chamoy.
                </div>
              </div>
            </div>
        `;
    } else if (payload.status === 'cancelado') {
        htmlContent = `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 4px solid #F2A900; border-radius: 20px; overflow: hidden; background-color: #FDF6E3;">
              <div style="background-color: #D91A2A; padding: 20px; text-align: center;">
                <h1 style="color: white; margin: 10px 0; font-size: 24px;">Nathikas</h1>
              </div>
              <div style="padding: 30px; color: #3E2723;">
                <h2 style="color: #D91A2A;">Pedido Cancelado</h2>
                <p>Hola <strong>${safeName}</strong>,</p>
                <p>Tu pedido <strong>#${shortId}</strong> ha sido cancelado por el siguiente motivo:</p>
                <blockquote style="background: #FDF6E3; padding: 10px; border-left: 5px solid #D91A2A; border: 1px solid #E6D9B8;">
                    ${safeReason}
                </blockquote>
                <div style="text-align: center; margin: 20px 0;">
                    <a href="https://wa.me/${SUPPORT_WHATSAPP}" style="background-color: #25D366; color: white; padding: 12px 24px; text-decoration: none; border-radius: 50px; font-weight: bold; font-size: 14px; display: inline-block;">
                        Contactar Soporte por WhatsApp
                    </a>
                    <p style="font-size: 10px; color: #999; margin-top: 5px;">Para gestionar tu reembolso o corrección.</p>
                </div>
                <p>Si crees que esto es un error, contáctanos usando el botón de arriba.</p>
                <div style="margin-top: 30px; border-top: 1px solid #E6D9B8; padding-top: 20px; font-size: 12px; color: #7D6B5D; text-align: center;">
                  Nathikas - Spicy Gummies &amp; Chamoy.
                </div>
              </div>
            </div>
        `;
    } else {
        htmlContent = `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 4px solid #F2A900; border-radius: 20px; padding: 30px; background-color: #FDF6E3;">
                <p>Hola ${safeName}, el estado de tu pedido #${shortId} ha cambiado a: <strong>${safeStatus}</strong>.</p>
            </div>
        `;
    }

    let pushTemplate = {
        title: 'Actualización de Pedido',
        body: `Tu pedido #${shortId} cambió a ${payload.status}`,
    };

    if (getApps().length > 0) {
        try {
            const settingsDoc = await getFirestore().doc('settings/global').get();
            if (settingsDoc.exists) {
                const templates = settingsDoc.data()?.notifications;
                const customPush = templates?.push?.[payload.status];
                if (customPush && typeof customPush.title === 'string' && typeof customPush.body === 'string') {
                    pushTemplate = customPush;
                }
            }
        } catch (err) {
            console.error('[NotificationSender] Error cargando plantillas de Firestore:', err);
        }
    }

    const results: { email: any; push: any } = { email: null, push: null };

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = parseInt(process.env.SMTP_PORT || '587', 10);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (smtpHost && smtpUser && smtpPass && isValidEmail(to)) {
        try {
            const transporter = nodemailer.createTransport({
                host: smtpHost,
                port: Number.isFinite(smtpPort) ? smtpPort : 587,
                secure: smtpPort === 465,
                auth: { user: smtpUser, pass: smtpPass },
            });

            const smtpFrom = process.env.SMTP_FROM || smtpUser;
            const info = await transporter.sendMail({
                from: `"Nathikas" <${smtpFrom}>`,
                to,
                subject: `Actualización de tu pedido Nathikas #${shortId} - ${payload.status}`,
                html: htmlContent,
            });
            results.email = { messageId: info.messageId, error: null };
        } catch (err: any) {
            console.error('[NotificationSender] Error enviando email:', err?.message || err);
            results.email = { error: 'Error al enviar correo' };
        }
    }

    if (getApps().length > 0 && payload.customerId) {
        try {
            const userDoc = await getFirestore().doc(`users/${payload.customerId}`).get();
            const tokens = Array.isArray(userDoc.data()?.fcmTokens) ? userDoc.data()!.fcmTokens : [];

            if (tokens.length > 0) {
                const response = await getMessaging().sendEachForMulticast({
                    notification: {
                        title: pushTemplate.title.replace(/{{orderId}}/g, shortId),
                        body: pushTemplate.body
                            .replace(/{{orderId}}/g, shortId)
                            .replace(/{{status}}/g, payload.status),
                    },
                    tokens,
                });
                results.push = {
                    successCount: response.successCount,
                    failureCount: response.failureCount,
                };
            }
        } catch (err: any) {
            console.error('[NotificationSender] Error enviando Push:', err?.message || err);
            results.push = { error: 'Error al enviar notificación push' };
        }
    }

    return results;
}
