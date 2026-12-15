"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.orderOne = exports.allOrders = exports.orderPostController = void 0;
const data_source_1 = require("../config/data-source");
const Order_1 = require("../entities/Order");
const orderPostController = async (userId, orderData) => {
    console.log("userId:", userId, "| orderData:", orderData);
    // 1. El pedido debe traer productos
    if (!orderData.items || orderData.items.length === 0) {
        throw new Error("El pedido no tiene productos");
    }
    let total = 0;
    const items = [];
    // 2. Revisa cada producto contra la base de datos
    for (const item of orderData.items) {
        if (!Number.isInteger(item.quantity) || item.quantity < 1) {
            throw new Error("Cantidad inválida");
        }
        const product = await data_source_1.productModel.findOneBy({ id: item.productId, active: true });
        if (!product)
            throw new Error(`El producto ${item.productId} no existe`);
        if (product.stock < item.quantity)
            throw new Error(`Stock insuficiente para ${product.name}`);
        const unitPrice = Number(product.price); // precio de la BD, no del cliente
        total += unitPrice * item.quantity;
        items.push({ productId: product.id, quantity: item.quantity, unitPrice });
    }
    // 3. Crea la orden con sus ítems y guárdala
    const order = data_source_1.orderModel.create({
        userId,
        totalPrice: total,
        status: Order_1.OrderStatus.PENDING,
        items,
    });
    return await data_source_1.orderModel.save(order);
};
exports.orderPostController = orderPostController;
const allOrders = async (userId) => {
    const order = await data_source_1.orderModel.find({ where: { userId }, order: { createdAt: "DESC" } });
    return order;
};
exports.allOrders = allOrders;
const orderOne = async (userId, id) => {
    const order = await data_source_1.orderModel.findOne({
        where: { id, userId }, // solo si el pedido es de este usuario
        relations: { items: { product: true } }, // trae ítems y datos del producto
    });
    if (!order)
        throw new Error("Pedido no encontrado");
    return order;
};
exports.orderOne = orderOne;
//# sourceMappingURL=orderController.js.map