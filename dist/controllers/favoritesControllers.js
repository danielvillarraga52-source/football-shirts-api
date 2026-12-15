"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteFavoriteController = exports.postFavoriteController = exports.allFavoritesController = void 0;
const data_source_1 = require("../config/data-source");
const allFavoritesController = async (userId) => {
    const favorites = await data_source_1.favoriteModel.find({
        where: { userId },
        relations: { product: true },
        order: { createdAt: "DESC" },
    });
    return favorites;
};
exports.allFavoritesController = allFavoritesController;
const postFavoriteController = async (userId, productId) => {
    const product = await data_source_1.productModel.findOneBy({ id: productId });
    if (!product)
        throw new Error("Producto no encontrado");
    const exists = await data_source_1.favoriteModel.findOneBy({ userId, productId });
    if (exists)
        throw new Error("Ya está en favoritos");
    const favorite = data_source_1.favoriteModel.create({ userId, productId });
    const saved = await data_source_1.favoriteModel.save(favorite);
    return { ...saved, product };
};
exports.postFavoriteController = postFavoriteController;
const deleteFavoriteController = async (userId, productId) => {
    const favorite = await data_source_1.favoriteModel.findOneBy({ userId, productId });
    if (!favorite)
        throw new Error("Este producto no está en tus favoritos");
    await data_source_1.favoriteModel.delete({ userId, productId });
    return { productId, isFavorite: false };
};
exports.deleteFavoriteController = deleteFavoriteController;
//# sourceMappingURL=favoritesControllers.js.map