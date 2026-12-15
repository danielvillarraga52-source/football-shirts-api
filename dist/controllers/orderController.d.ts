import CreateOrderDto from "../interfaces/orders/CreateOrderDto";
import { Order } from "../entities/Order";
export declare const orderPostController: (userId: number, orderData: CreateOrderDto) => Promise<Order>;
export declare const allOrders: (userId: number) => Promise<Order[]>;
export declare const orderOne: (userId: number, id: number) => Promise<Order>;
//# sourceMappingURL=orderController.d.ts.map