import express from "express";

import verifyToken from "../middleware/verifyToken.js";
import verifyAdmin from "../middleware/verifyAdmin.js"
import { addProduct, deleteProduct, getAllProducts, getProductBySlug, updateProduct } from "../controllers/products.controller.js";


const router = express.Router();

router.get("/", getAllProducts);
router.get("/:slug", getProductBySlug);
router.post("/", verifyToken, verifyAdmin, addProduct);
router.put("/:id", verifyToken, verifyAdmin, updateProduct);
router.delete("/:id", verifyToken, verifyAdmin, deleteProduct);

export default router;