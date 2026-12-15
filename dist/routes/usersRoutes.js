"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const userHandler_1 = require("../handlers/userHandler");
const auth_1 = __importDefault(require("../middleware/auth"));
const auth_2 = require("../middleware/auth");
const usersRouter = (0, express_1.Router)();
usersRouter.get("/", auth_1.default, auth_2.verifyRole, userHandler_1.getAllUsers);
usersRouter.post("/create", userHandler_1.createUser);
usersRouter.post("/login", userHandler_1.logueo);
usersRouter.get("/profile", auth_1.default, userHandler_1.profileHandler);
usersRouter.delete("/delete/:id", auth_1.default, auth_2.verifyRole, userHandler_1.deleteUser);
usersRouter.get("/:id", auth_1.default, auth_2.verifyRole, userHandler_1.getByUser);
usersRouter.put("/update/:id", auth_1.default, auth_2.verifyRole, userHandler_1.updateUserHandler);
exports.default = usersRouter;
//# sourceMappingURL=usersRoutes.js.map