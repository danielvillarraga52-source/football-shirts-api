import { Response,Request } from "express"
import {stripe, createCheckoutSessionController,markOrderPaidController,cancelExpiredOrderController, } from "../controllers/paymentsController";
import Stripe from "stripe";
import { stripeWebhookSecret } from "../config/envs";

export const createCheckoutSessionHandler = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).userId;          // del token
        const orderId = Number(req.params.orderId);  // de la URL

        if (!Number.isInteger(orderId) || orderId <= 0) {
            return res.status(400).json({ error: "Id de pedido inválido" });
        }

        const createPayment = await createCheckoutSessionController(userId, orderId);
        res.status(200).json(createPayment);
    } catch (error) {
        res.status(400).json({
            error: error instanceof Error ? error.message : "Error desconocido"
        });
    }
};

export const stripeWebhookHandler = async (req: Request, res: Response) => {
  let event: Stripe.Event;

  try {
    console.log(Buffer.isBuffer(req.body));
    // req.body es un Buffer con los bytes originales; la firma se calcula sobre eso
    event = stripe.webhooks.constructEvent(
      req.body,
      req.headers["stripe-signature"] as string,
      stripeWebhookSecret
    );
  } catch (err){
   console.error("WEBHOOK ERROR:", err);
  return res.status(400).send("Firma inválida");
  }

  try {
    if (event.type === "checkout.session.completed") {
  const session = event.data.object as Stripe.Checkout.Session;

  console.log("===== CHECKOUT COMPLETED =====");
  console.log("Session ID:", session.id);
  console.log("Client Ref:", session.client_reference_id);
  console.log("Metadata:", session.metadata);
  console.log("Payment Status:", session.payment_status);

  const orderId = Number(session.metadata?.orderId);

  if (!orderId || Number.isNaN(orderId)) {
    console.log("Webhook sin orderId. Probablemente generado con stripe trigger.");
    return res.status(200).json({ received: true });
  }

  if (session.payment_status === "paid") {
    await markOrderPaidController(orderId);
  }
}

    res.status(200).json({ received: true });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error procesando el evento");   // con 500 Stripe reintenta
  }
};