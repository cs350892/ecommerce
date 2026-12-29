import { query } from "../config/index.js";

export const getReviewsDb = async (productId) => {
    const { rows: reviews } = await query(
        `SELECT reviews.*, users.username,users.fullname FROM 
        reviews JOIN users ON reviews.user_id=users.user_id
        WHERE reviews.product_id=$1
        ORDER BY reviews.date DESC
        `,
        [productId]
    )
    return reviews;
}

export const createProductReviewDb = async ({
    userId,
    productId,
    content,
    rating
}) => {
    const { rows: review } = await query(
        `
        INSERT INTO reviews(user_id,product_id,content,rating,date)
        VALUES($1,$2,$3,$4,CURRENT_DATE)
        RETURNING *,
        
        `,
        [userId, productId, content, rating]
    );
    return review[0];
}