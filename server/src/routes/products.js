import express from "express";

import verifyToken from "../middleware/verifyToken.js";
import verifyAdmin from "../middleware/verifyAdmin.js"
import { addProduct, deleteProduct, getAllProducts, getProductBySlug, updateProduct } from "../controllers/products.controller.js";
import { getProductReviews, createProductReview } from "../controllers/products.controller.js";


const router = express.Router();

router.get("/", getAllProducts);
router.get("/:slug", getProductBySlug);
router.post("/", verifyToken, verifyAdmin, addProduct);
router.put("/:id", verifyToken, verifyAdmin, updateProduct);
router.delete("/:id", verifyToken, verifyAdmin, deleteProduct);
router.get("/:id/reviews", getProductReviews);
router.post("/:id/reviews", verifyToken, createProductReview)

export default router;