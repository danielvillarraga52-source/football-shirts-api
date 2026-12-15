import { Product } from "../entities/Product";
export declare const allFavoritesController: (userId: number) => Promise<import("../entities/Favorite").Favorite[]>;
export declare const postFavoriteController: (userId: number, productId: number) => Promise<{
    product: Product;
    userId: number;
    productId: number;
    createdAt: Date;
    user: import("../entities/User").User;
}>;
export declare const deleteFavoriteController: (userId: number, productId: number) => Promise<{
    productId: number;
    isFavorite: boolean;
}>;
//# sourceMappingURL=favoritesControllers.d.ts.map