"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const orderHandler_1 = require("../handlers/orderHandler");
const auth_1 = __importDefault(require("../middleware/auth"));
const orderRouter = (0, express_1.Router)();
orderRouter.get("/", auth_1.default, orderHandler_1.getAllOrderHandler);
orderRouter.get("/:id", auth_1.default, orderHandler_1.getOrderHandler);
orderRouter.post("/create", auth_1.default, orderHandler_1.postOrderHandler);
exports.default = orderRouter;
//# sourceMappingURL=order.js.map