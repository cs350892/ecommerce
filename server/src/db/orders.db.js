
import { query } from "../config/index.js";

export const createOrderDb = async ({
    userId,
    amount,
    total,
    ref,
    paymentMethod
}) => {
    const { rows: order } = await query(
        `INSERT INTO orders(
            user_id,
            amount,
            total,
            ref,
            payment_method,
            status
        )
        VALUES($1, $2, $3, $4, $5, $6)
        RETURNING *`,
        [userId, amount, total, ref, paymentMethod, "complete"]
    );

    return order[0];
};

export const emptyCartDb = async (cartId) => {
    await query(`
        DELETE FROM cart_item 
        WHERE cart_id=$1
        `,
        [cartId])
    return true;
}


export const getAllOrdersDb = async ({
    userId,
    limit,
    offset
}) => {
    const { rows: orders } = await query(
        `SELECT * FROM ORDERS
        WHERE user_id=$1
        LIMIT $2
        OFFSET $3`,
        [userId, limit, offset]
    )
    return orders;
}

export const getOrderByIdDb = async ({
    id,
    userId
}) => {
    const { rows: order } = await query(
        `SELECT orders.*,
        order_item.product_id,
        order_item.quantity,
        products.name,
        products.price
        FROM orders 
        JOIN order_item on orders.order_id=order_item.order_id
        JOIN products 
        ON products.product_id=order_item.product_id
        WHERE orders.order_id=$1
        AND orders.user_id=$2
        `,
        [id, userId]
    )
    return order;
}

