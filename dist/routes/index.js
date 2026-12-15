"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const usersRoutes_1 = __importDefault(require("./usersRoutes"));
const productsRouters_1 = __importDefault(require("./productsRouters"));
const categoriesRouters_1 = __importDefault(require("./categoriesRouters"));
const favorites_1 = __importDefault(require("./favorites"));
const order_1 = __importDefault(require("./order"));
const paymentRouter_1 = __importDefault(require("./paymentRouter"));
const router = (0, express_1.Router)();
router.use("/users", usersRoutes_1.default);
router.use("/products", productsRouters_1.default);
router.use("/categories", categoriesRouters_1.default);
router.use("/favorites", favorites_1.default);
router.use("/order", order_1.default);
router.use("/payments", paymentRouter_1.default);
exports.default = router;
//# sourceMappingURL=index.js.map