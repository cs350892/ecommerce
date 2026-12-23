import express from 'express'
import { createAccount } from '../controllers/auth.controller.js';

const router = express.Router();

router.post("/signup", createAccount);

export default router;