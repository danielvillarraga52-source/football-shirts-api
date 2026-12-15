import { User } from './User';
import { OrderItem } from './OrderItem';
export declare enum OrderStatus {
    PENDING = "pending",
    PAID = "paid",
    CANCELLED = "cancelled"
}
export declare class Order {
    id: number;
    userId: number;
    status: OrderStatus;
    totalPrice: number;
    stripeSessionId: string | null;
    createdAt: Date;
    user: User;
    items: OrderItem[];
}
//# sourceMappingURL=Order.d.ts.map