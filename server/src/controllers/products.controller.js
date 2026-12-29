import { ErrorHandler } from "../helpers/error.js";
import * as productService from "../services/product.service.js";

export const getAllProducts = async (req, res) => {

    const { page = 1 } = req.query;

    const products = await productService.getAllProducts(Number(page));
    res.status(200).json(products);
}

export const getProductBySlug = async (req, res) => {
    const product = await productService.getProductBySlug(req.params.slug);
    res.status(200).json(product);
}

export const getProductById = async (req, res) => {
    const product = await productService.getProductByIdDb(req.params.id);
    res.status(200).json(product);
}

export const addProduct = async (req, res) => {
    const product = await productService.addProduct(req.body);
    res.status(201).json(product);
}

export const updateProduct = async (req, res) => {

    const updated = await productService.updateProduct(
        {
            id: req.params.id,
            ...req.body
        }
    )
    res.status(200).json(updated);
}

export const deleteProduct = async (req, res) => {
    const deleted = await productService.deleteProduct(req.params.id);
    res.status(200).json({
        message: "Deleted Successfully",
        product: deleted
    })
}

export const getProductReviews = async (req, res) => {
    const reviews = await productService.getProductReviews(req.params.id);
    res.status(200).json(reviews);
}

export const createProductReview = async (req, res) => {

    const review = await productService.createProductReview({
        userId: req.user.id,
        productId: req.params.id,
        ...req.body
    });

    res.status(201).json(review)


}







