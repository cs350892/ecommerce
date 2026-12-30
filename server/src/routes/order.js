import express, { Router } from "express";
import verifyToken from "../middleware/verifyToken.js";
import { createOrder, getAllOrders, getOrderById } from "../controllers/orders.controller.js";

const router = express.Router();

router.post("/", verifyToken, createOrder);
router.get("/", verifyToken, getAllOrders);
router.get("/:id", verifyToken, getOrderById);

export default router;