"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productDeleteHandler = exports.productUpdateHandler = exports.productOneHandler = exports.productCreateHandler = exports.productAllHandlers = void 0;
const productController_1 = require("../controllers/productController");
const productAllHandlers = async (req, res) => {
    try {
        const allProducts = await (0, productController_1.allProductsController)();
        res.status(200).json(allProducts);
    }
    catch (error) {
        return res.status(400).json({
            error: error instanceof Error
                ? error.message
                : "Error desconocido"
        });
    }
};
exports.productAllHandlers = productAllHandlers;
const productCreateHandler = async (req, res) => {
    try {
        const { name, description, price, stock, imageUrl, categoryId } = req.body;
        console.log(req.body);
        const newProduct = await (0, productController_1.createProductController)({ name, description, price, stock, imageUrl, categoryId });
        res.status(201).json(newProduct);
    }
    catch (error) {
        return res.status(400).json({
            error: error instanceof Error
                ? error.message
                : "Error desconocido"
        });
    }
};
exports.productCreateHandler = productCreateHandler;
const productOneHandler = async (req, res) => {
    try {
        const { id } = req.params;
        const oneProduct = await (0, productController_1.oneProductController)(Number(id));
        res.status(200).json(oneProduct);
    }
    catch (error) {
        return res.status(400).json({
            error: error instanceof Error
                ? error.message
                : "Error desconocido"
        });
    }
};
exports.productOneHandler = productOneHandler;
const productUpdateHandler = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, price, stock, imageUrl } = req.body;
        const editProduct = await (0, productController_1.editProductController)(Number(id), { name, description, price, stock, imageUrl });
        res.status(200).json(editProduct);
    }
    catch (error) {
        return res.status(400).json({
            error: error instanceof Error
                ? error.message
                : "Error desconocido"
        });
    }
};
exports.productUpdateHandler = productUpdateHandler;
const productDeleteHandler = async (req, res) => {
    try {
        const { id } = req.params;
        const deleteProduct = await (0, productController_1.productDeleteController)(Number(id));
        res.status(200).json(deleteProduct);
    }
    catch (error) {
        return res.status(400).json({
            error: error instanceof Error
                ? error.message
                : "Error desconocido"
        });
    }
};
exports.productDeleteHandler = productDeleteHandler;
//# sourceMappingURL=productHandler.js.map