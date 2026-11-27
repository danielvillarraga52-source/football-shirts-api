import { Response,Request } from "express"
import { createCheckoutSessionController } from "../controllers/paymentsController";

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
} 