import type { Handler } from '@netlify/functions';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { ensureFirebaseAdmin, verifyBearerToken } from './_lib/firebase-admin';
import { isValidEmail, sendOrderNotification } from './_lib/notification-sender';

const DOC_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;
const MAX_ITEMS_PER_ORDER = 50;
const MAX_QUANTITY_PER_ITEM = 500;

function sanitizeString(value: unknown, maxLen: number): string {
    if (typeof value !== 'string') return '';
    return value.trim().slice(0, maxLen);
}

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
        const requestUid = caller.uid;

        let payload: any;
        try {
            payload = JSON.parse(event.body || '{}');
        } catch {
            return { statusCode: 400, body: JSON.stringify({ error: 'Cuerpo JSON inválido' }) };
        }

        const items = payload.items;
        if (!Array.isArray(items) || items.length === 0 || items.length > MAX_ITEMS_PER_ORDER) {
            return {
                statusCode: 400,
                body: JSON.stringify({ error: 'El pedido debe contener entre 1 y 50 productos válidos.' }),
            };
        }

        // Strict item validation before hitting Firestore
        const sanitizedItems: { id: string; quantity: number; promotionId?: string }[] = [];
        for (const rawItem of items) {
            if (!rawItem || typeof rawItem !== 'object') {
                return { statusCode: 400, body: JSON.stringify({ error: 'Producto inválido en el pedido.' }) };
            }
            const id = typeof rawItem.id === 'string' ? rawItem.id.trim() : '';
            const quantity = Number(rawItem.quantity);
            const promotionId =
                typeof rawItem.promotionId === 'string' && rawItem.promotionId.trim()
                    ? rawItem.promotionId.trim()
                    : undefined;

            if (!DOC_ID_REGEX.test(id)) {
                return { statusCode: 400, body: JSON.stringify({ error: 'Identificador de producto inválido.' }) };
            }
            if (promotionId && !DOC_ID_REGEX.test(promotionId)) {
                return { statusCode: 400, body: JSON.stringify({ error: 'Identificador de promoción inválido.' }) };
            }
            if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY_PER_ITEM) {
                return {
                    statusCode: 400,
                    body: JSON.stringify({ error: `Cantidad inválida (debe ser un entero entre 1 y ${MAX_QUANTITY_PER_ITEM}).` }),
                };
            }
            sanitizedItems.push({ id, quantity, promotionId });
        }

        const userName = sanitizeString(payload.userName, 120);
        const userPhone = sanitizeString(payload.userPhone, 40);
        const userCedula = sanitizeString(payload.userCedula, 40);
        const userEmail = sanitizeString(payload.userEmail, 254);

        if (!userName || !userPhone || !userCedula) {
            return {
                statusCode: 400,
                body: JSON.stringify({ error: 'Faltan datos obligatorios del comprador.' }),
            };
        }

        if (userEmail && !isValidEmail(userEmail)) {
            return {
                statusCode: 400,
                body: JSON.stringify({ error: 'El correo electrónico proporcionado no es válido.' }),
            };
        }

        const isGift = Boolean(payload.isGift);
        const recipient =
            isGift && payload.recipient && typeof payload.recipient === 'object'
                ? {
                      name: sanitizeString(payload.recipient.name, 120),
                      phone: sanitizeString(payload.recipient.phone, 40),
                      cedula: sanitizeString(payload.recipient.cedula, 40),
                  }
                : null;

        const selectedState = sanitizeString(payload.selectedState, 80);
        const shippingMethod = sanitizeString(payload.shippingMethod, 60);
        const selectedAgency = sanitizeString(payload.selectedAgency, 160);
        const address = sanitizeString(payload.address, 300);
        const selectedPickup =
            payload.selectedPickup && typeof payload.selectedPickup === 'object'
                ? {
                      id: sanitizeString(payload.selectedPickup.id, 128),
                      name: sanitizeString(payload.selectedPickup.name, 140),
                      address: sanitizeString(payload.selectedPickup.address, 250),
                  }
                : null;

        const userLocation =
            payload.userLocation &&
            typeof payload.userLocation.lat === 'number' &&
            typeof payload.userLocation.lng === 'number' &&
            Number.isFinite(payload.userLocation.lat) &&
            Number.isFinite(payload.userLocation.lng)
                ? { lat: payload.userLocation.lat, lng: payload.userLocation.lng }
                : null;

        const paymentBank = sanitizeString(payload.paymentBank, 80);
        const paymentSourceBank = sanitizeString(payload.paymentSourceBank, 100);
        const paymentReference = sanitizeString(payload.paymentReference, 80);
        const paymentId = sanitizeString(payload.paymentId, 40);
        const paymentPhone = sanitizeString(payload.paymentPhone, 40);
        const zelleEmail = sanitizeString(payload.zelleEmail, 254);
        const zelleSenderName = sanitizeString(payload.zelleSenderName, 120);

        const appliedPromoId =
            payload.appliedPromotion &&
            typeof payload.appliedPromotion.id === 'string' &&
            DOC_ID_REGEX.test(payload.appliedPromotion.id.trim())
                ? payload.appliedPromotion.id.trim()
                : null;

        const db = getFirestore();

        // Fetch Global Settings for Discounts
        let globalDiscounts: any = null;
        const globalSettingsDoc = await db.collection('settings').doc('global').get();
        if (globalSettingsDoc.exists) {
            globalDiscounts = globalSettingsDoc.data()?.discounts || null;
        }

        // --- TRANSACTION START ---
        const result = await db.runTransaction(async (transaction) => {
            const now = new Date();
            let txIsBackorder = false;

            // 1. Pre-fetch all primary documents (Products, Item Promotions, and optional Applied Promotion)
            const primaryItemRefs = sanitizedItems.map((item) =>
                item.promotionId
                    ? db.collection('promotions').doc(item.promotionId)
                    : db.collection('products').doc(item.id)
            );
            const primaryDocs = await transaction.getAll(...primaryItemRefs);

            let appliedPromoData: any = null;
            if (appliedPromoId) {
                const appliedPromoSnap = await transaction.get(db.collection('promotions').doc(appliedPromoId));
                if (appliedPromoSnap.exists) {
                    const pData = appliedPromoSnap.data() as any;
                    const expiresAt = pData.expiresAt?.toDate ? pData.expiresAt.toDate() : null;
                    if (pData.enabled && (!expiresAt || expiresAt > now)) {
                        appliedPromoData = { id: appliedPromoSnap.id, ...pData };
                    }
                }
            }

            const promoDataMap = new Map<string, any>();
            const productRefsToFetch = new Set<string>();

            primaryDocs.forEach((docSnap, idx) => {
                const requestedItem = sanitizedItems[idx];
                if (!docSnap.exists) {
                    throw new Error(`El item solicitado (${requestedItem.id}) no existe en nuestra base de datos.`);
                }
                const data = docSnap.data()!;
                if (requestedItem.promotionId) {
                    promoDataMap.set(docSnap.id, data);
                    (data.applicableProducts || []).forEach((p: any) => {
                        if (typeof p?.productId === 'string' && DOC_ID_REGEX.test(p.productId)) {
                            productRefsToFetch.add(p.productId);
                        }
                    });
                } else {
                    productRefsToFetch.add(docSnap.id);
                }
            });

            // 2. Fetch all unique products involved for atomic stock validation
            const uniqueProductRefs = Array.from(productRefsToFetch).map((id) =>
                db.collection('products').doc(id)
            );
            const uniqueProductDocs =
                uniqueProductRefs.length > 0 ? await transaction.getAll(...uniqueProductRefs) : [];
            const actualProductData = new Map<string, any>();
            uniqueProductDocs.forEach((docSnap) => {
                if (docSnap.exists) actualProductData.set(docSnap.id, docSnap.data());
            });

            const updates = new Map<string, number>();
            const backorders: { productId: string; productName: string; quantityNeeded: number }[] = [];
            const finalProcessedItems: any[] = [];
            let currentSubtotal = 0;

            // 3. Validate, compute server-authoritative totals, and deduct stock
            for (const requestedItem of sanitizedItems) {
                if (requestedItem.promotionId) {
                    const promoData = promoDataMap.get(requestedItem.promotionId);
                    if (!promoData || !promoData.enabled) {
                        throw new Error(`La promoción ${promoData?.title || ''} ya no está disponible.`);
                    }

                    const expiresAt = promoData.expiresAt?.toDate ? promoData.expiresAt.toDate() : null;
                    if (expiresAt && expiresAt < now) {
                        throw new Error(`La promoción ${promoData.title} ha caducado.`);
                    }

                    const promoPrice = Number(promoData.price);
                    if (!Number.isFinite(promoPrice) || promoPrice < 0) {
                        throw new Error('Configuración de precio inválida para la promoción.');
                    }
                    currentSubtotal += promoPrice * requestedItem.quantity;

                    const promoProductsMeta: { id: string; quantity: number }[] = [];
                    (promoData.applicableProducts || []).forEach((ap: any) => {
                        const pData = actualProductData.get(ap.productId);
                        if (!pData) return;

                        const perBundleQty = Math.max(1, Math.floor(Number(ap.quantity) || 1));
                        const totalQuantityInPromo = perBundleQty * requestedItem.quantity;
                        const currentStock = updates.has(ap.productId)
                            ? updates.get(ap.productId)!
                            : Math.max(0, Number(pData.stock) || 0);
                        const canDeduct = Math.min(currentStock, totalQuantityInPromo);

                        if (canDeduct > 0) {
                            updates.set(ap.productId, currentStock - canDeduct);
                        }

                        if (currentStock < totalQuantityInPromo) {
                            txIsBackorder = true;
                            backorders.push({
                                productId: ap.productId,
                                productName: pData.name,
                                quantityNeeded: totalQuantityInPromo - currentStock,
                            });
                        }

                        promoProductsMeta.push({ id: ap.productId, quantity: perBundleQty });
                    });

                    finalProcessedItems.push({
                        id: requestedItem.id,
                        promotionId: requestedItem.promotionId,
                        name: promoData.title,
                        quantity: requestedItem.quantity,
                        price: promoPrice,
                        isPromotion: true,
                        promoProducts: promoProductsMeta,
                    });
                } else {
                    const pData = actualProductData.get(requestedItem.id);
                    if (!pData || pData.enabled === false) {
                        throw new Error('El producto solicitado no está disponible.');
                    }

                    let basePrice = Number(pData.price);
                    const configDeliveryCost = Math.max(0, Number(pData.deliveryCost) || 0);

                    if (appliedPromoData) {
                        const promoProduct = (appliedPromoData.applicableProducts || []).find(
                            (p: any) => p.productId === requestedItem.id
                        );
                        if (
                            promoProduct &&
                            typeof promoProduct.promoPrice === 'number' &&
                            promoProduct.promoPrice >= 0
                        ) {
                            basePrice = promoProduct.promoPrice;
                        }
                    }

                    if (!Number.isFinite(basePrice) || basePrice < 0) {
                        throw new Error('Configuración de precio inválida para el producto.');
                    }

                    const finalPricePerUnit = basePrice + configDeliveryCost;
                    const currentStock = updates.has(requestedItem.id)
                        ? updates.get(requestedItem.id)!
                        : Math.max(0, Number(pData.stock) || 0);
                    const toDeduct = Math.min(currentStock, requestedItem.quantity);

                    if (toDeduct > 0) {
                        updates.set(requestedItem.id, currentStock - toDeduct);
                    }

                    if (currentStock < requestedItem.quantity) {
                        txIsBackorder = true;
                        backorders.push({
                            productId: requestedItem.id,
                            productName: pData.name,
                            quantityNeeded: requestedItem.quantity - currentStock,
                        });
                    }

                    let percentDiscount = 0;
                    if (!appliedPromoData && globalDiscounts && requestedItem.quantity >= 6) {
                        const tier1 = Number(globalDiscounts.tier1) || 0;
                        percentDiscount = Math.min(Math.max(tier1, 0), 90);
                    }

                    const itemTotal = finalPricePerUnit * requestedItem.quantity;
                    const discountForItem = itemTotal * (percentDiscount / 100);
                    currentSubtotal += itemTotal - discountForItem;

                    finalProcessedItems.push({
                        id: requestedItem.id,
                        name: pData.name,
                        quantity: requestedItem.quantity,
                        price: finalPricePerUnit,
                    });
                }
            }

            const subtotal = Math.round(currentSubtotal * 100) / 100;
            const total = subtotal;

            const orderRef = db.collection('orders').doc();
            const orderData = {
                customerId: requestUid,
                userName,
                userPhone,
                userCedula,
                userEmail,
                isGift,
                recipient,
                items: finalProcessedItems,
                subtotal,
                total,
                selectedState,
                shippingMethod,
                selectedAgency,
                selectedPickup,
                address,
                userLocation,
                deliveryCost: 0,
                paymentBank,
                paymentSourceBank,
                paymentReference,
                paymentId,
                paymentPhone,
                zelleEmail,
                zelleSenderName,
                status: 'pendiente',
                isBackorder: txIsBackorder,
                appliedPromotion: appliedPromoData
                    ? { id: appliedPromoData.id, title: appliedPromoData.title || '' }
                    : null,
                createdAt: FieldValue.serverTimestamp(),
            };

            updates.forEach((newStock, productId) => {
                transaction.update(db.collection('products').doc(productId), { stock: newStock });
            });

            transaction.set(orderRef, orderData);

            backorders.forEach((bo) => {
                const needRef = db.collection('production_needs').doc();
                transaction.set(needRef, {
                    orderId: orderRef.id,
                    productId: bo.productId,
                    productName: bo.productName,
                    quantityNeeded: bo.quantityNeeded,
                    status: 'pendiente',
                    createdAt: FieldValue.serverTimestamp(),
                });
            });

            return { orderId: orderRef.id, isBackorder: txIsBackorder };
        });
        // --- TRANSACTION END ---

        // Send confirmation email/push directly in-process (no HTTP self-fetch or untrusted Origin header)
        if (userEmail) {
            await sendOrderNotification({
                to: userEmail,
                userName,
                orderId: result.orderId,
                customerId: requestUid,
                status: 'pendiente',
            }).catch((err) => console.error('[CreateOrderSys] Error en notificación:', err));
        }

        return {
            statusCode: 200,
            body: JSON.stringify({
                message: 'Pedido creado exitosamente',
                orderId: result.orderId,
                isBackorder: result.isBackorder,
            }),
        };
    } catch (error: any) {
        console.error('❌ [CreateOrderSys] Error:', error?.code || error?.message || error);

        let status = 500;
        let message = 'Hubo un error al procesar tu pedido. Inténtalo de nuevo.';

        if (error?.code && String(error.code).startsWith('auth/')) {
            status = 401;
            message = 'Token de autenticación inválido.';
        } else if (
            typeof error?.message === 'string' &&
            (error.message.includes('no existe') ||
                error.message.includes('no está disponible') ||
                error.message.includes('ha caducado'))
        ) {
            status = 400;
            message = error.message;
        }

        return {
            statusCode: status,
            body: JSON.stringify({ error: message }),
        };
    }
};
