import express from "express";
import {
  addItem,
  decrementCartItem,
  deleteItem,
  getCart,
  incrementCartItem,
} from "../controllers/cart.controller.js";
import verifyToken from "../middleware/verifyToken.js";
const router = express.Router();

router.use(verifyToken);
router.get("/", getCart);
router.post("/add", addItem)
router.put("/increment", incrementCartItem);
router.put("/decrement", decrementCartItem);
router.delete("/delete", deleteItem);

export default router;
