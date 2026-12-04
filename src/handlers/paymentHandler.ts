import { Response, Request } from "express";
import {
  stripe,
  createCheckoutSessionController,
  markOrderPaidController,
} from "../controllers/paymentsController";
import Stripe from "stripe";
import { stripeWebhookSecret } from "../config/envs";

export const createCheckoutSessionHandler = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId; // del token
    const orderId = Number(req.params.orderId); // de la URL

    if (!Number.isInteger(orderId) || orderId <= 0) {
      return res.status(400).json({ error: "Id de pedido inválido" });
    }

    const createPayment = await createCheckoutSessionController(userId, orderId);
    res.status(200).json(createPayment);
  } catch (error) {
    res.status(400).json({
      error: error instanceof Error ? error.message : "Error desconocido",
    });
  }
};

export const stripeWebhookHandler = async (req: Request, res: Response) => {
  let event: Stripe.Event;

  // 1. Verificar la firma (req.body debe ser un Buffer)
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      req.headers["stripe-signature"] as string,
      stripeWebhookSecret
    );
  } catch (err) {
    console.error("WEBHOOK ERROR:", err);
    return res.status(400).send("Firma inválida");
  }

  console.log("Evento recibido:", event.type);

  // 2. Procesar el evento
  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;

      console.log("CHECKOUT COMPLETED", {
        id: session.id,
        clientRef: session.client_reference_id,
        metadata: session.metadata,
        paymentStatus: session.payment_status,
      });

      // Usa metadata.orderId, y si no existe, client_reference_id
      const orderId = Number(session.metadata?.orderId ?? session.client_reference_id);

      if (!orderId || Number.isNaN(orderId)) {
        console.log("SALIDA 1: sin orderId (probablemente stripe trigger o sesión vieja)");
        return res.status(200).json({ received: true });
      }

      if (session.payment_status !== "paid") {
        console.log("SALIDA 2: payment_status =", session.payment_status);
        return res.status(200).json({ received: true });
      }

      await markOrderPaidController(orderId);
      console.log("markOrderPaidController terminó para la orden", orderId);
    }

    // Otros eventos (payment_intent.succeeded, etc.) se ignoran con 200
    return res.status(200).json({ received: true });
  } catch (error) {
    console.error("ERROR PROCESANDO EVENTO:", error);
    return res.status(500).send("Error procesando el evento"); // con 500 Stripe reintenta
  }
};