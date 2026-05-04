import express from 'express';
const router = express.Router();
import { createAccount, getAccount } from '../controllers/account.controller.js';
import {authMiddleware} from '../middleware/auth.middleware.js';
import verifyCustomer from '../controllers/verify.controller.js';



router.post("/create", authMiddleware, createAccount);

//verify customer
router.post("/verify", authMiddleware, verifyCustomer);

//
router.get("/name-enquiry", authMiddleware, getAccount);

export default router;