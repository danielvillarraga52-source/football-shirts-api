"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const categorieHandler_1 = require("../handlers/categorieHandler");
const auth_1 = __importDefault(require("../middleware/auth"));
const auth_2 = require("../middleware/auth");
const categoriesRouters = (0, express_1.Router)();
categoriesRouters.get("/", categorieHandler_1.getAllCategories);
categoriesRouters.post("/create", auth_1.default, auth_2.verifyRole, categorieHandler_1.createCategorie);
categoriesRouters.put("/edit/:id", auth_1.default, auth_2.verifyRole, categorieHandler_1.updateCategorie);
categoriesRouters.delete("/delete/:id", auth_1.default, auth_2.verifyRole, categorieHandler_1.deleteCategorie);
exports.default = categoriesRouters;
//# sourceMappingURL=categoriesRouters.js.map