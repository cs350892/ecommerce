import * as orderService from "../services/order.service.js";

export const createOrder = async (req, res) => {
    const order = await orderService.createOrder({ userId: req.user.id, ...req.body });
    res.status(201).json(order)
}

export const getAllOrders = async (req, res) => {
    const { page = 1 } = req.query;
    const orders = await orderService.getAllOrders({
        userId: req.user.id,
        page: Number(page),
    });
    res.status(200).json(orders);
}

export const getOrderById = async (req, res) => {
    const order = await orderService.getOrderById({
        id: req.params.id,
        userId: req.user.id,
    });
    res.status(200).json(order);
}