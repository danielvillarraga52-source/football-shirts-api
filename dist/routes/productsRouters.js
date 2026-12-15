"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const productHandler_1 = require("../handlers/productHandler");
const auth_1 = __importDefault(require("../middleware/auth"));
const auth_2 = require("../middleware/auth");
const productsRouters = (0, express_1.Router)();
productsRouters.get("/", productHandler_1.productAllHandlers);
productsRouters.post("/create", auth_1.default, auth_2.verifyRole, productHandler_1.productCreateHandler);
productsRouters.get("/:id", productHandler_1.productOneHandler);
productsRouters.put("/edit/:id", auth_1.default, auth_2.verifyRole, productHandler_1.productUpdateHandler);
productsRouters.delete("/delete/:id", auth_1.default, auth_2.verifyRole, productHandler_1.productDeleteHandler);
exports.default = productsRouters;
//# sourceMappingURL=productsRouters.js.map