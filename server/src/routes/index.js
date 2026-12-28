import express from "express";
import authRoutes from "./auth.js";
import userRoutes from "./users.js";
import productRoutes from "./products.js"

const router = express.Router();

router.get("/health", (req, res) => {
    res.json({ status: "ok" });
})

router.use("/auth", authRoutes)
router.use("/users", userRoutes)
router.use("/products", productRoutes);


export default router;