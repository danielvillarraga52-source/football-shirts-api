"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyRole = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const envs_1 = require("../config/envs");
const Enum_1 = __importDefault(require("../interfaces/Enum"));
const verifyToken = (req, res, next) => {
    let token = req.headers.authorization;
    if (!token) {
        return res.status(401).json({ error: "Token no proporcionado" });
    }
    let jwtToken = token.split(" ")[1];
    if (!jwtToken) {
        return res.status(401).json({
            error: "Formato de token inválido"
        });
    }
    try {
        const payload = jsonwebtoken_1.default.verify(jwtToken, envs_1.claveJwt);
        req.userId = payload.id;
        req.role = payload.role;
        next();
    }
    catch (error) {
        return res.status(401).json({
            error: "Token inválido"
        });
    }
};
const verifyRole = (req, res, next) => {
    const role = req.role;
    if (role === Enum_1.default.ADMIN) {
        return next();
    }
    return res.status(403).json({
        error: "No autorizado"
    });
};
exports.verifyRole = verifyRole;
exports.default = verifyToken;
//# sourceMappingURL=auth.js.map