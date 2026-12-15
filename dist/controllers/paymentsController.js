"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.markOrderPaidController = exports.createCheckoutSessionController = exports.stripe = void 0;
const data_source_1 = require("../config/data-source");
const Order_1 = require("../entities/Order");
const stripe_1 = __importDefault(require("stripe"));
const envs_1 = require("../config/envs");
const data_source_2 = require("../config/data-source");
const Order_2 = require("../entities/Order");
const OrderItem_1 = require("../entities/OrderItem");
const Product_1 = require("../entities/Product");
exports.stripe = new stripe_1.default(envs_1.stripeSecrect);
const createCheckoutSessionController = async (userId, orderId) => {
    // 1. Busca el pedido, pero solo si es de este usuario
    const order = await data_source_1.orderModel.findOne({
        where: { id: orderId, userId },
        relations: { items: { product: true } },
    });
    if (!order)
        throw new Error("Pedido no encontrado");
    // 2. Solo se paga un pedido pendiente
    if (order.status !== Order_1.OrderStatus.PENDING) {
        throw new Error("Este pedido ya no está pendiente de pago");
    }
    // 3. Revisa que todavía haya stock de cada producto
    for (const item of order.items) {
        if (!item.product.active || item.product.stock < item.quantity) {
            throw new Error(`Ya no hay stock suficiente de ${item.product.name}`);
        }
    }
    // 4. Si ya tenía una sesión abierta, se reutiliza en vez de crear otra
    if (order.stripeSessionId) {
        const previous = await exports.stripe.checkout.sessions.retrieve(order.stripeSessionId);
        if (previous.status === "open" && previous.url) {
            return { url: previous.url, orderId: order.id };
        }
    }
    // 5. Crea la sesión con los precios guardados en la BD
    const session = await exports.stripe.checkout.sessions.create({
        mode: "payment",
        line_items: order.items.map((item) => ({
            quantity: item.quantity,
            price_data: {
                currency: "cop",
                unit_amount: item.unitPrice * 100, // pesos → unidad menor
                product_data: {
                    name: item.product.name,
                    ...(item.product.imageUrl ? { images: [item.product.imageUrl] } : {}),
                },
            },
        })),
        client_reference_id: String(order.id),
        metadata: { orderId: String(order.id) },
        expires_at: Math.floor(Date.now() / 1000) + 30 * 60, // caduca en 30 minutos
        success_url: `${envs_1.clienteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${envs_1.clienteUrl}/cart`,
    });
    // 6. Guarda el id de la sesión en el pedido
    order.stripeSessionId = session.id;
    await data_source_1.orderModel.save(order);
    return { url: session.url, orderId: order.id };
};
exports.createCheckoutSessionController = createCheckoutSessionController;
class OutOfStockError extends Error {
}
const markOrderPaidController = async (orderId) => {
    try {
        await data_source_2.AppDataSource.transaction(async (manager) => {
            // Bloquea la fila del pedido: dos avisos iguales no lo procesan a la vez
            const order = await manager.findOne(Order_2.Order, {
                where: { id: orderId },
                lock: { mode: "pessimistic_write" },
            });
            if (!order) {
                console.log("SALIDA 3: orden no encontrada", orderId);
                return;
            }
            if (order.status !== Order_1.OrderStatus.PENDING) {
                console.log("SALIDA 4: status actual =", order.status, "| esperado =", Order_1.OrderStatus.PENDING);
                return;
            }
            console.log("Orden encontrada, descontando stock...");
            const items = await manager.find(OrderItem_1.OrderItem, { where: { orderId } });
            for (const item of items) {
                // Descuenta solo si todavía hay stock suficiente
                const result = await manager
                    .createQueryBuilder()
                    .update(Product_1.Product)
                    .set({ stock: () => `stock - ${Number(item.quantity)}` })
                    .where("id = :id AND stock >= :qty", { id: item.productId, qty: item.quantity })
                    .execute();
                if (!result.affected)
                    throw new OutOfStockError(`Sin stock del producto ${item.productId}`);
            }
            order.status = Order_1.OrderStatus.PAID;
            await manager.save(order);
            console.log("Orden", orderId, "marcada como PAID");
        });
    }
    catch (error) {
        if (error instanceof OutOfStockError) {
            // Pagó, pero el stock se agotó: la transacción se revirtió
            await data_source_1.orderModel.update(orderId, { status: Order_1.OrderStatus.CANCELLED });
            console.error(`Pedido ${orderId} pagado sin stock. Hay que reembolsar desde el panel de Stripe.`);
            return;
        }
        throw error; // errores inesperados: Stripe reintenta
    }
};
exports.markOrderPaidController = markOrderPaidController;
//# sourceMappingURL=paymentsController.js.map