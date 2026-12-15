"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postOrderHandler = exports.getOrderHandler = exports.getAllOrderHandler = void 0;
const orderController_1 = require("../controllers/orderController");
const getAllOrderHandler = async (req, res) => {
    try {
        const userId = req.userId;
        const orders = await (0, orderController_1.allOrders)(userId);
        res.status(200).json(orders);
    }
    catch (error) {
        res.status(400).json({
            error: error instanceof Error
                ? error.message
                : "Error desconocido"
        });
    }
};
exports.getAllOrderHandler = getAllOrderHandler;
const getOrderHandler = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;
        const cambio = Number(id);
        const order = await (0, orderController_1.orderOne)(userId, cambio);
        res.status(200).json(order);
    }
    catch (error) {
        res.status(400).json({
            error: error instanceof Error
                ? error.message
                : "Error desconocido"
        });
    }
};
exports.getOrderHandler = getOrderHandler;
const postOrderHandler = async (req, res) => {
    try {
        const userId = req.userId;
        const orderNew = await (0, orderController_1.orderPostController)(userId, req.body);
        res.status(201).json(orderNew);
    }
    catch (error) {
        res.status(400).json({
            error: error instanceof Error
                ? error.message
                : "Error desconocido",
        });
    }
};
exports.postOrderHandler = postOrderHandler;
/*
router.post("/");
router.get("/");
router.get("/:id");
router.patch("/:id/status");
router.post("/:id/checkout"); */ 
//# sourceMappingURL=orderHandler.js.map