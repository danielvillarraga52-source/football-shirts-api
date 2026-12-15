import { Response, Request } from "express";
export declare const createCheckoutSessionHandler: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const stripeWebhookHandler: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=paymentHandler.d.ts.map