"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.databaseUrl = exports.stripeWebhookSecret = exports.clienteUrl = exports.stripeSecrect = exports.claveJwt = exports.PORT = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.PORT = process.env.PORT;
const jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret) {
    throw new Error("JWT_SECRET no está definida");
}
exports.claveJwt = jwtSecret;
exports.stripeSecrect = process.env.STRIPE_SECRET_KEY;
exports.clienteUrl = process.env.CLIENT_URL || "http://localhost:3000";
exports.stripeWebhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
exports.databaseUrl = process.env.DATABASE_URL;
//# sourceMappingURL=envs.js.map