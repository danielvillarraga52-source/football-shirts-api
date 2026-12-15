import Stripe from "stripe";
export declare const stripe: Stripe;
export declare const createCheckoutSessionController: (userId: number, orderId: number) => Promise<{
    url: string | null;
    orderId: number;
}>;
export declare const markOrderPaidController: (orderId: number) => Promise<void>;
//# sourceMappingURL=paymentsController.d.ts.map