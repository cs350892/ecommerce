import express from 'express'
import { createAccount, loginUser, forgotPassword, resetPassword, googleLogin } from '../controllers/auth.controller.js';
const router = express.Router();

router.post("/signup", createAccount);
router.post("/login", loginUser);
router.post("/google", googleLogin);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);



export default router;