import { createOrderDb, emptyCartDb, getAllOrdersDb, getOrderByIdDb } from "../db/orders.db.js";
import { getCartDb, createCartDb } from "../db/cart.db.js";
import { ErrorHandler } from "../helpers/error.js";


export const createOrder = async ({
    userId,
    amount,
    total,
    ref,
    paymentMethod
}) => {
    const cart = await getCartDb(userId);
    if (!cart.length) {
        throw new ErrorHandler(404, "Cart is empty");
    }

    const order = await createOrderDb({ userId, amount, total, ref, paymentMethod });

    const userCart = await createCartDb(userId)
    await emptyCartDb(userCart.id);

    return order;

}

export const getAllOrders = async ({ userId, page = 1 }) => {

    const limit = 10;
    const offset = (page - 1) * limit;

    const orders = await getAllOrdersDb({ userId, limit, offset });

    return orders;

}

export const getOrderById = async ({
    id,
    userId
}) => {
    const order = await getOrderByIdDb({ id, userId });
    if (!order.length) {
        throw new ErrorHandler(404, "Order not found");

    }
    return order;
}
