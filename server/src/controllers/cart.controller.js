import * as cartService from "../services/cart.service.js";

export const getCart = async (req, res) => {
    const items = await cartService.getCart(req.user.id);
    res.status(200).json({ items });
}

export const addItem = async (req, res) => {
    const items = await cartService.addItem({
        userId: req.user.id,
        ...req.body
    });
    res.status(200).json({ items })
}

export const incrementCartItem = async (req, res) => {
    const items = await cartService.incrementCartItem({
        userId: req.user.id,
        product_id: req.body.product_id
    });
    res.status(200).json({ items });
}

export const decrementCartItem = async (req, res) => {
    const items = await cartService.decrementCartItem({
        userId: req.user.id,
        product_id: req.body.product_id
    });
    res.status(200).json({ items })
}

export const deleteItem = async (req, res) => {
    const items = await cartService.removeItem({
        userId: req.user.id,
        product_id: req.body.product_id
    });
    res.status(200).json({ items })
}