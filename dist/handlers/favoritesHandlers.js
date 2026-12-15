"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteFavoriteHandler = exports.createFavoriteController = exports.getAllFavorites = void 0;
const favoritesControllers_1 = require("../controllers/favoritesControllers");
const getAllFavorites = async (req, res) => {
    try {
        const userId = req.userId;
        const allFavorites = await (0, favoritesControllers_1.allFavoritesController)(userId);
        res.status(200).json(allFavorites);
    }
    catch (error) {
        return res.status(400).json({
            error: error instanceof Error
                ? error.message
                : "Error desconocido"
        });
    }
};
exports.getAllFavorites = getAllFavorites;
const createFavoriteController = async (req, res) => {
    try {
        const productId = Number(req.params.productId);
        const userId = req.userId;
        const favorite = await (0, favoritesControllers_1.postFavoriteController)(userId, productId);
        res.status(201).json(favorite);
    }
    catch (error) {
        res.status(400).json({
            error: error instanceof Error ? error.message : "Error desconocido",
        });
    }
};
exports.createFavoriteController = createFavoriteController;
const deleteFavoriteHandler = async (req, res) => {
    try {
        const productId = Number(req.params.productId);
        const userId = req.userId;
        const removeProduct = await (0, favoritesControllers_1.deleteFavoriteController)(userId, productId);
        res.status(200).json(removeProduct);
    }
    catch (error) {
        res.status(400).json({
            error: error instanceof Error ? error.message : "Error desconocido",
        });
    }
};
exports.deleteFavoriteHandler = deleteFavoriteHandler;
//# sourceMappingURL=favoritesHandlers.js.map