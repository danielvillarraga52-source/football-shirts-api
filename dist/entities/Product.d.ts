import { Category } from './Category';
import { Favorite } from './Favorite';
import { OrderItem } from './OrderItem';
export declare class Product {
    id: number;
    name: string;
    description?: string;
    price: number;
    stock: number;
    imageUrl?: string;
    active: boolean;
    category: Category;
    createdAt: Date;
    favorites: Favorite[];
    orderItems: OrderItem[];
}
//# sourceMappingURL=Product.d.ts.map