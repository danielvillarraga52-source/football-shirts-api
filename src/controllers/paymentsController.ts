import { orderModel } from "../config/data-source";
import { OrderStatus } from "../entities/Order";
import Stripe from "stripe";
import { stripeSecrect, clienteUrl } from "../config/envs";
import { AppDataSource } from "../config/data-source";
import { Order } from "../entities/Order";
import { OrderItem } from "../entities/OrderItem";
import { Product } from "../entities/Product";


export const stripe: Stripe = new Stripe(stripeSecrect);



export const createCheckoutSessionController = async (userId: number, orderId: number) => {
  // 1. Busca el pedido, pero solo si es de este usuario
  const order = await orderModel.findOne({
    where: { id: orderId, userId },
    relations: { items: { product: true } },
  });
  if (!order) throw new Error("Pedido no encontrado");

  // 2. Solo se paga un pedido pendiente
  if (order.status !== OrderStatus.PENDING) {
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
    const previous = await stripe.checkout.sessions.retrieve(order.stripeSessionId);
    if (previous.status === "open" && previous.url) {
      return { url: previous.url, orderId: order.id };
    }
  }

  // 5. Crea la sesión con los precios guardados en la BD
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: order.items.map((item) => ({
      quantity: item.quantity,
      price_data: {
        currency: "cop",
        unit_amount: item.unitPrice * 100,   // pesos → unidad menor
        product_data: {
  name: item.product.name,
  ...(item.product.imageUrl ? { images: [item.product.imageUrl] } : {}),
},
      },
    })),
    client_reference_id: String(order.id),
    metadata: { orderId: String(order.id) },
    expires_at: Math.floor(Date.now() / 1000) + 30 * 60,   // caduca en 30 minutos
    success_url: `${clienteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${clienteUrl}/cart`,
  });

  // 6. Guarda el id de la sesión en el pedido
  order.stripeSessionId = session.id;
  await orderModel.save(order);

  return { url: session.url, orderId: order.id };
};

class OutOfStockError extends Error {}

export const markOrderPaidController = async (orderId: number) => {
  try {
    await AppDataSource.transaction(async (manager) => {
      // Bloquea la fila del pedido: dos avisos iguales no lo procesan a la vez
      const order = await manager.findOne(Order, {
        where: { id: orderId },
        lock: { mode: "pessimistic_write" },
      });

      if (!order) {
        console.log("SALIDA 3: orden no encontrada", orderId);
        return;
      }

      if (order.status !== OrderStatus.PENDING) {
        console.log("SALIDA 4: status actual =", order.status, "| esperado =", OrderStatus.PENDING);
        return;
      }

      console.log("Orden encontrada, descontando stock...");

      const items = await manager.find(OrderItem, { where: { orderId } });

      for (const item of items) {
        // Descuenta solo si todavía hay stock suficiente
        const result = await manager
          .createQueryBuilder()
          .update(Product)
          .set({ stock: () => `stock - ${Number(item.quantity)}` })
          .where("id = :id AND stock >= :qty", { id: item.productId, qty: item.quantity })
          .execute();

        if (!result.affected) throw new OutOfStockError(`Sin stock del producto ${item.productId}`);
      }

      order.status = OrderStatus.PAID;
      await manager.save(order);
      console.log("Orden", orderId, "marcada como PAID");
    });
  } catch (error) {
    if (error instanceof OutOfStockError) {
      // Pagó, pero el stock se agotó: la transacción se revirtió
      await orderModel.update(orderId, { status: OrderStatus.CANCELLED });
      console.error(`Pedido ${orderId} pagado sin stock. Hay que reembolsar desde el panel de Stripe.`);
      return;
    }
    throw error; // errores inesperados: Stripe reintenta
  }
};