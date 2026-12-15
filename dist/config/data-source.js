"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.orderModel = exports.favoriteModel = exports.productModel = exports.categoryModel = exports.userModel = exports.AppDataSource = void 0;
const typeorm_1 = require("typeorm");
const User_1 = require("../entities/User");
const Category_1 = require("../entities/Category");
const Product_1 = require("../entities/Product");
const Favorite_1 = require("../entities/Favorite");
const Order_1 = require("../entities/Order");
const OrderItem_1 = require("../entities/OrderItem");
exports.AppDataSource = new typeorm_1.DataSource({
    type: "postgres",
    host: "localhost",
    port: 5432,
    username: "postgres",
    password: "santafe",
    database: "store_shirts",
    synchronize: true,
    //dropSchema:true,
    logging: false,
    entities: [User_1.User, Category_1.Category, Product_1.Product, Favorite_1.Favorite, Order_1.Order, OrderItem_1.OrderItem],
    subscribers: [],
    migrations: [],
});
exports.userModel = exports.AppDataSource.getRepository(User_1.User);
exports.categoryModel = exports.AppDataSource.getRepository(Category_1.Category);
exports.productModel = exports.AppDataSource.getRepository(Product_1.Product);
exports.favoriteModel = exports.AppDataSource.getRepository(Favorite_1.Favorite);
exports.orderModel = exports.AppDataSource.getRepository(Order_1.Order);
//# sourceMappingURL=data-source.js.map