import { DataSource } from "typeorm";
import { User } from "../entities/User";
import { Category } from "../entities/Category";
import { Product } from "../entities/Product";
import { Favorite } from "../entities/Favorite";
import { Order } from "../entities/Order";
export declare const AppDataSource: DataSource;
export declare const userModel: import("typeorm").Repository<User>;
export declare const categoryModel: import("typeorm").Repository<Category>;
export declare const productModel: import("typeorm").Repository<Product>;
export declare const favoriteModel: import("typeorm").Repository<Favorite>;
export declare const orderModel: import("typeorm").Repository<Order>;
//# sourceMappingURL=data-source.d.ts.map