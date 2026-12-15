"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const favoritesHandlers_1 = require("../handlers/favoritesHandlers");
const auth_1 = __importDefault(require("../middleware/auth"));
const favoritesRouter = (0, express_1.Router)();
favoritesRouter.get("/", auth_1.default, favoritesHandlers_1.getAllFavorites);
favoritesRouter.post("/create/:productId", auth_1.default, favoritesHandlers_1.createFavoriteController);
favoritesRouter.delete("/delete/:productId", auth_1.default, favoritesHandlers_1.deleteFavoriteHandler);
exports.default = favoritesRouter;
//# sourceMappingURL=favorites.js.map