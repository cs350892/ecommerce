import { query } from "../config/index.js";


export const createCartDb = async (userId) => {
    const { rows: cart } = await query(
        `INSERT INTO cart (user_id)
        VALUES($1)
        ON CONFLICT (user_id) DO UPDATE SET
        user_id= EXCLUDED.user_id
        RETURNING id
        `,
        [userId]
    )
    return cart[0];
};


export const getCartDb = async (userId) => {
    const { rows } = await query(
        `SELECT 
        products.product_id ,
         products.name,
          products.price,
        products.image_url,
        cart_item.quantity,
        (products.price * cart_item.quantity)::numeric(10,2) AS subtotal
        FROM cart
        JOIN cart_item ON cart_id = cart_item.cart_id
        JOIN products ON cart_item.product_id = products.product_id
        WHERE cart.user_id = $1

        
        `,
        [userId]
    )
    return rows;
}

export const addItemDb = async ({
    cart_id, product_id,
    quantity
}) => {
    await query(`
        INSERT INTO cart_item (cart_id,product_id,quantity)
        VALUES($1,$2,$3)
        On CONFLICT(cart_id,product_id)
        DO UPDATE SET quantity = cart_item.quantity + EXCLUDED.quantity
        `,
        [cart_id, product_id, quantity])
    return true;
}

export const incrementCartItemDb = async ({
    cart_id,
    product_id
}) => {
    const { rows } = await query(
        `
-      UPDATE cart_item
      SET quantity=quantity+1
      WHERE cart_id=$1 AND product_id=$2
      RETURNING *
        `,
        [cart_id, product_id]

    )
    return rows[0];

}

export const decrementCartItemDb = async ({
    cart_id,
    product_id
}) => {
    const { rows } = await query(
        `UPDATE cart_item
        SET quantity = quantity -1
        WHERE cart_id=$1
         AND product_id=$2
         AND quantity>0
         RETURNING *`,
        [cart_id, product_id]
    )
    return rows[0]
}

export const removeCartItemDb = async ({
    cart_id,
    product_id
}) => {
    const { rows } = await query(
        `DELETE cart_item
        WHERE cart_id=$1 AND product_id=$2
        RETURNING *
        `,
        [cart_id, product_id]
    )
    return rows[0];
}
