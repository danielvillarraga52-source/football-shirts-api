"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCategorie = exports.updateCategorie = exports.createCategorie = exports.getAllCategories = void 0;
const categoriesController_1 = require("../controllers/categoriesController");
const getAllCategories = async (req, res) => {
    try {
        const categories = await (0, categoriesController_1.allCategoriesController)();
        res.status(200).json(categories);
    }
    catch (error) {
        return res.status(400).json({
            error: error instanceof Error
                ? error.message
                : 'Error desconocido'
        });
    }
};
exports.getAllCategories = getAllCategories;
const createCategorie = async (req, res) => {
    try {
        const { name, slug } = req.body;
        const categories = await (0, categoriesController_1.createCategoryController)({ name, slug });
        res.status(200).json(categories);
    }
    catch (error) {
        return res.status(400).json({
            error: error instanceof Error
                ? error.message
                : 'Error desconocido'
        });
    }
};
exports.createCategorie = createCategorie;
const updateCategorie = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, slug } = req.body;
        const editCategorie = await (0, categoriesController_1.editCategorieController)(Number(id), { name, slug });
        res.status(200).json(editCategorie);
    }
    catch (error) {
        return res.status(400).json({
            error: error instanceof Error
                ? error.message
                : 'Error desconocido'
        });
    }
};
exports.updateCategorie = updateCategorie;
const deleteCategorie = async (req, res) => {
    const { id } = req.params;
    try {
        const deleteCategory = await (0, categoriesController_1.deleteCategorieController)(Number(id));
        res.status(200).json({ deleteCategory, mssg: "Categoria eliminada" });
    }
    catch (error) {
        return res.status(400).json({
            error: error instanceof Error
                ? error.message
                : "Error desconocido"
        });
    }
};
exports.deleteCategorie = deleteCategorie;
//# sourceMappingURL=categorieHandler.js.map