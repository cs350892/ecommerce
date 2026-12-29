

import { query } from "../config/index.js";

export const getAllProductsDb = async ({ limit, offset }) => {
    const { rows: products } = await query(
        `SELECT products.* , ROUND(AVG(reviews.rating),1) AS avg_rating ,
        COUNT(reviews.id) AS count FROM products 
        LEFT JOIN reviews ON products.product_id =reviews.product_id
        GROUP BY products.product_id
        ORDER BY products.product_id DESC
        LIMIT $1 OFFSET $2
        
        `,
        [limit, offset]
    );
    return products;
}

export const getProductBySlugDb = async (slug) => {

    const { rows: product } = await query(
        `SELECT products.* , ROUND(AVG(reviews.rating),1) AS avg_rating,
        COUNT(reviews.id) AS count FROM products LEFT JOIN reviews ON
        products.product_id = reviews.product_id
        WHERE products.slug = $1
        GROUP BY products.product_id
        `,
        [slug]
    )
    return product[0];

}

export const createProductDb = async ({ name, slug, price, description, image_url }) => {
    const { rows: product } = await query(
        `INSERT INTO products(name, slug, price, description, image_url)
     VALUES($1, $2, $3, $4, $5)
     RETURNING *`,
        [name, slug, price, description, image_url]
    );
    return product[0];
};

export const getProductByIdDb = async (id) => {
    const { rows: product } = await query(
        `
        SELECT * FROM products WHERE 
        product_id =$1
        `,
        [id]
    )
    return product[0];
}

export const updateProductDb = async ({
    id,
    name,
    price,
    description,
    image_url
}) => {

    const { rows: product } = await query(
        `UPDATE products 
        SET name=$1,
         price=$2,
          description=$3,
          image_url=$4
          WHERE product_id=$5
          RETURNING *
          `,
        [name, price, description, image_url, id]
    );
    return product[0];

}

export const deleteProductdDb = async (id) => {
    const { rows: product } = await query(`DELETE FROM products WHERE product_id = $1
        RETURNING *`,
        [id]
    )
    return product[0];
}

