import express from "express";
import {
    deleteUser,
    getAllUsers,
    getUserById,
    getUserProfile,
    updateUser
} from "../controllers/users.controller.js";
import verifyToken from "../middleware/verifyToken.js";
import verifyAdmin from "../middleware/verifyAdmin.js";

const router = express.Router();
router.use(verifyToken);
router.get("/", verifyAdmin, getAllUsers);
router.get("/profile", verifyToken, getUserProfile);
router.get("/:id", verifyAdmin, getUserById);
router.put("/:id", updateUser);
router.delete("/:id", verifyAdmin, deleteUser);

export default router;


