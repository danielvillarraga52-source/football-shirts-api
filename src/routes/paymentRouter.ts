import { Router } from "express";
import { createCheckoutSessionHandler } from "../handlers/paymentHandler";
import verifyToken from "../middleware/auth";

const paymentRouter=Router();

paymentRouter.post("/checkout/:orderId",verifyToken,createCheckoutSessionHandler)


export default paymentRouter;