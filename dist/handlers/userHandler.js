"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUserHandler = exports.getByUser = exports.profileHandler = exports.logueo = exports.createUser = exports.getAllUsers = void 0;
const userController_1 = require("../controllers/userController");
const getAllUsers = async (req, res) => {
    try {
        const allUsers = await (0, userController_1.getAllUsersController)();
        res.status(200).json(allUsers);
    }
    catch (error) {
        return res.status(400).json({
            error: error instanceof Error ? error.message : "Error desconocido"
        });
    }
};
exports.getAllUsers = getAllUsers;
const createUser = async (req, res) => {
    const { name, lastName, email, passwordHash, role } = req.body;
    try {
        const { user, token } = await (0, userController_1.createUserController)({ name, lastName, email, passwordHash, role });
        res.status(200).json({ user, token });
    }
    catch (error) {
        return res.status(400).json({
            error: error instanceof Error ? error.message : "Error desconocido"
        });
    }
};
exports.createUser = createUser;
const logueo = async (req, res) => {
    const { email, password } = req.body;
    try {
        const { user, token } = await (0, userController_1.logueoUserController)({ email, password });
        res.status(200).json({ user, token });
    }
    catch (error) {
        res.status(401).json({ error: error instanceof Error ? error.message : "Error desconocido" });
    }
};
exports.logueo = logueo;
const profileHandler = async (req, res) => {
    try {
        const userId = req.userId;
        const user = await (0, userController_1.profileController)(userId);
        res.status(200).json(user);
    }
    catch (error) {
        res.status(404).json({ error: error instanceof Error ? error.message : "Error desconocido" });
    }
};
exports.profileHandler = profileHandler;
const getByUser = async (req, res) => {
    const { id } = req.params;
    try {
        const user = await (0, userController_1.getByUserController)(Number(id));
        res.status(200).json(user);
    }
    catch (error) {
        res.status(400).json({ error: error instanceof Error ? error.message : "Error desconocido" });
    }
};
exports.getByUser = getByUser;
const updateUserHandler = async (req, res) => {
    const { name, email, passwordHash } = req.body;
    const { id } = req.params;
    try {
        const userChange = await (0, userController_1.updateUserController)(Number(id), { name, email, passwordHash });
        res.status(200).json(userChange);
    }
    catch (error) {
        res.status(400).json({ error: error instanceof Error ? error.message : "Error desconocido" });
    }
};
exports.updateUserHandler = updateUserHandler;
const deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        const user = await (0, userController_1.userDeleteController)(Number(id));
        res.status(200).json(user);
    }
    catch (error) {
        res.status(404).json({
            error: error instanceof Error
                ? error.message
                : "Error desconocido",
        });
    }
};
exports.deleteUser = deleteUser;
//# sourceMappingURL=userHandler.js.map