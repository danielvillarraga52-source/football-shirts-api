import { Router,raw } from "express";
import { createCheckoutSessionHandler,stripeWebhookHandler } from "../handlers/paymentHandler";
import verifyToken from "../middleware/auth";

const paymentRouter=Router();

paymentRouter.post("/checkout/:orderId",verifyToken,createCheckoutSessionHandler);
paymentRouter.post("/webhook",stripeWebhookHandler);
//paymentRouter.post("/webhook",stripeWebhookHandler);


export default paymentRouter;