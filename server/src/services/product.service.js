import {
    getAllProductsDb,
    getProductBySlugDb,
    createProductDb,
    getProductByIdDb,
    updateProductDb,
    deleteProductdDb
} from "../db/product.db.js";
import { createProductReviewDb, getReviewsDb } from "../db/review.db.js";
import { ErrorHandler } from "../helpers/error.js";

export const getAllProducts = async (page = 1) => {
    const limit = 12;
    const offset = (page - 1) * limit;
    return getAllProductsDb({ limit, offset })

}

export const getProductBySlug = async (slug) => {
    const product = await getProductBySlugDb(slug);
    if (!product) {
        throw new ErrorHandler(404, "product not found");
    }
    return product;
}



export const addProduct = async ({
    name, price, description, image_url
}) => {

    if (!name || !price) {
        throw new ErrorHandler(400, "Please Provide required fields ...");
    }
    const slug = name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-");
    return createProductDb({ name, slug, price, description, image_url });
}



export const updateProduct = async ({ id, ...fields }) => {
    const existing = await getProductByIdDb(id);
    if (!existing) {
        throw new ErrorHandler(404, "product not found..");
    }

    return updateProductDb({
        id,
        name: fields.name ?? existing.name,
        price: fields.price ?? existing.price,
        description: fields.description ?? existing.description,
        image_url: fields.image_url ?? existing.image_url
    });

}

export const deleteProduct = async (id) => {

    const deleted = await deleteProductdDb(id);
    if (!deleted) {
        throw new ErrorHandler(404, "product not found");
    }
    return deleted;
}

export const getProductReviews = async (productId) => {
    return getReviewsDb(productId)
};

export const createProductReview = async ({
    userId,
    productId,
    content,
    rating
}) => {

    if (!content || !rating) {
        throw new ErrorHandler(400, "Content and rating are required")
    }

    return createProductReviewDb({ userId, productId, content, rating })
}
