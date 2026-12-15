"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const paymentHandler_1 = require("../handlers/paymentHandler");
const auth_1 = __importDefault(require("../middleware/auth"));
const paymentRouter = (0, express_1.Router)();
paymentRouter.post("/checkout/:orderId", auth_1.default, paymentHandler_1.createCheckoutSessionHandler);
paymentRouter.post("/webhook", paymentHandler_1.stripeWebhookHandler);
//paymentRouter.post("/webhook",stripeWebhookHandler);
exports.default = paymentRouter;
//# sourceMappingURL=paymentRouter.js.map