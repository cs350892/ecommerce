import { addItemDb, createCartDb, decrementCartItemDb, getCartDb, incrementCartItemDb, removeCartItemDb } from "../db/cart.db.js";

export const getCart = async (userId) => {
    await createCartDb(userId);
    return getCartDb(userId);
}

export const addItem = async ({
    userId,
    product_id,
    quantity = 1
}) => {
    const cart = await createCartDb(userId);
    await addItemDb({
        cart_id: cart.id,
        product_id, quantity
    });
    return getCartDb(userId);
}

export const incrementCartItem = async ({ userId, product_id }) => {
    const cart = await createCartDb(userId);
    await incrementCartItemDb({ cart_id: cart.id, product_id })
    return getCartDb(userId);
}

export const decrementCartItem = async ({ userId, product_id }) => {
    const cart = await createCartDb(userId);
    await decrementCartItemDb({ cart_id: cart.id, product_id })
    return getCartDb(userId);
}

export const removeItem = async ({ userId, product_id }) => {
    const cart = await createCartDb(userId);

    await removeCartItemDb({ cart_id: cart.id, product_id })
    return getCartDb(userId);
}
