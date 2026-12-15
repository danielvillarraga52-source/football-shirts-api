"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productDeleteController = exports.editProductController = exports.oneProductController = exports.allProductsController = exports.createProductController = void 0;
const data_source_1 = require("../config/data-source");
const createProductController = async (productData) => {
    const category = await data_source_1.categoryModel.findOne({
        where: {
            id: productData.categoryId
        }
    });
    if (!category) {
        throw new Error("La categoría no existe");
    }
    const nuevo = data_source_1.productModel.create({
        name: productData.name,
        price: productData.price,
        stock: productData.stock,
        category
    });
    if (productData.description) {
        nuevo.description = productData.description;
    }
    if (productData.imageUrl) {
        nuevo.imageUrl = productData.imageUrl;
    }
    return await data_source_1.productModel.save(nuevo);
}; /*  */
exports.createProductController = createProductController;
const allProductsController = async () => {
    const products = await data_source_1.productModel.find({ relations: { category: true } });
    return products;
};
exports.allProductsController = allProductsController;
const oneProductController = async (id) => {
    const product = await data_source_1.productModel.findOne({ where: { id }, relations: { category: true } });
    if (!product)
        throw new Error("No existe este producto");
    return product;
};
exports.oneProductController = oneProductController;
const editProductController = async (id, productData) => {
    const newProduct = await data_source_1.productModel.findOneBy({ id });
    if (!newProduct) {
        throw new Error("no existe el producto");
    }
    const updateCategory = data_source_1.productModel.merge(newProduct, productData);
    const results = await data_source_1.productModel.save(updateCategory);
    return results;
};
exports.editProductController = editProductController;
const productDeleteController = async (id) => {
    const productDelete = await data_source_1.productModel.delete(id);
    return productDelete;
};
exports.productDeleteController = productDeleteController;
//# sourceMappingURL=productController.js.map