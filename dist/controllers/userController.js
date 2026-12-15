"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userDeleteController = exports.updateUserController = exports.getByUserController = exports.getAllUsersController = exports.profileController = exports.logueoUserController = exports.createUserController = void 0;
const data_source_1 = require("../config/data-source");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const envs_1 = require("../config/envs");
const checkEmailExist = async (email) => {
    const userEmail = await data_source_1.userModel.findOneBy({ email });
    ;
    return userEmail;
};
const createUserController = async (userData) => {
    const emailExiste = await checkEmailExist(userData.email);
    if (!userData.name || !userData.lastName || !userData.email || !userData.passwordHash) {
        throw Error("Faltan datos obligatorios");
    }
    if (emailExiste) {
        throw Error("ya existe usuario con este email");
    }
    const salts = await bcrypt_1.default.genSalt(10);
    const hash = await bcrypt_1.default.hash(userData.passwordHash, salts);
    const user = await data_source_1.userModel.create({ ...userData, passwordHash: hash });
    const result = await data_source_1.userModel.save(user);
    const token = jsonwebtoken_1.default.sign({ id: result.id, email: result.email, role: result.role }, envs_1.claveJwt, { expiresIn: "2h" });
    return { user: result,
        token };
};
exports.createUserController = createUserController;
const logueoUserController = async (userData) => {
    const user = await checkEmailExist(userData.email);
    if (!user) {
        throw Error("No existe usuario con este email");
    }
    const isMatch = await bcrypt_1.default.compare(userData.password, user.passwordHash);
    if (!isMatch)
        throw Error("No coincide la contraseña proporcionada");
    const token = jsonwebtoken_1.default.sign({ id: user.id, email: user.email, role: user.role }, envs_1.claveJwt, { expiresIn: "2h" });
    return { user,
        token
    };
};
exports.logueoUserController = logueoUserController;
const profileController = async (id) => {
    const user = await data_source_1.userModel.findOneBy({ id });
    if (!user)
        throw new Error("Usuario no encontrado");
    return user;
};
exports.profileController = profileController;
const getAllUsersController = async () => {
    const users = await data_source_1.userModel.find();
    return users;
};
exports.getAllUsersController = getAllUsersController;
const getByUserController = async (id) => {
    const user = await data_source_1.userModel.findOneBy({ id });
    if (!user)
        throw Error("No existe el usuario");
    else
        return user;
};
exports.getByUserController = getByUserController;
const updateUserController = async (id, userData) => {
    const user = await data_source_1.userModel.findOneBy({ id });
    if (!user) {
        throw new Error("Usuario no encontrado");
    }
    if (userData.passwordHash) {
        const salt = await bcrypt_1.default.genSalt(10);
        user.passwordHash = await bcrypt_1.default.hash(userData.passwordHash, salt);
    }
    if (userData.name) {
        user.name = userData.name;
    }
    if (userData.email) {
        user.email = userData.email;
    }
    return await data_source_1.userModel.save(user);
};
exports.updateUserController = updateUserController;
const userDeleteController = async (id) => {
    const user = await data_source_1.userModel.findOneBy({ id });
    if (!user) {
        throw new Error("Usuario no encontrado");
    }
    user.active = false;
    await data_source_1.userModel.save(user);
    return {
        message: "Usuario desactivado correctamente",
    };
};
exports.userDeleteController = userDeleteController;
//# sourceMappingURL=userController.js.map