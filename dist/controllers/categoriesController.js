"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCategorieController = exports.editCategorieController = exports.createCategoryController = exports.allCategoriesController = void 0;
const data_source_1 = require("../config/data-source");
const allCategoriesController = async () => {
    const categories = await data_source_1.categoryModel.find();
    if (categories.length === 0) {
        throw Error("No hay categorias registradas");
    }
    return categories;
};
exports.allCategoriesController = allCategoriesController;
const createCategoryController = async (categoryData) => {
    const categoryExist = await data_source_1.categoryModel.findOne({
        where: [
            { name: categoryData.name },
            { slug: categoryData.slug }
        ]
    });
    if (categoryExist) {
        throw new Error("Categoria ya existente");
    }
    const newCategory = data_source_1.categoryModel.create(categoryData);
    return await data_source_1.categoryModel.save(newCategory);
};
exports.createCategoryController = createCategoryController;
const editCategorieController = async (id, categoryData) => {
    const editCategory = await data_source_1.categoryModel.findOneBy({ id });
    if (!editCategory) {
        throw Error("No existe esta categoria");
    }
    const updateCategory = data_source_1.categoryModel.merge(editCategory, categoryData);
    const results = await data_source_1.categoryModel.save(updateCategory);
    return results;
};
exports.editCategorieController = editCategorieController;
const deleteCategorieController = async (id) => {
    const deleteCategory = await data_source_1.categoryModel.findOneBy({ id });
    if (!deleteCategory) {
        throw new Error("No existe esta categoria");
    }
    const results = await data_source_1.categoryModel.delete(id);
    return results;
};
exports.deleteCategorieController = deleteCategorieController;
//# sourceMappingURL=categoriesController.js.map