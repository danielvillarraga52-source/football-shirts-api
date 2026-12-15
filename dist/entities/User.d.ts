import { Order } from './Order';
import { Favorite } from './Favorite';
export declare enum Role {
    CUSTOMER = "customer",
    ADMIN = "admin"
}
export declare class User {
    id: number;
    name: string;
    lastName: string;
    email: string;
    passwordHash: string;
    role: Role;
    active: boolean;
    createdAt: Date;
    orders: Order[];
    favorites: Favorite[];
}
//# sourceMappingURL=User.d.ts.map