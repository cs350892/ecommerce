import express from "express";
import authRoutes from "./auth.js";
import userRoutes from "./users.js";
import productRoutes from "./products.js"
import cartRoutes from "./cart.js"
import orderRoutes from "./order.js"
import paymentRoutes from "./payment.js"
const router = express.Router();

router.get("/health", (req, res) => {
    res.json({ status: "ok" });
})

router.use("/auth", authRoutes)
router.use("/users", userRoutes)
router.use("/products", productRoutes);
router.use("/cart", cartRoutes)
router.use("/order", orderRoutes);
router.use("/payment", paymentRoutes);



export default router;