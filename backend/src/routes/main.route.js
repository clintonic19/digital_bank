import express from 'express';
const router = express.Router();

import authRoutes from './auth.routes.js';
import accountRoutes from './account.route.js';

router.use("/auth", authRoutes)
router.use("/account", accountRoutes)
// router.use("/")

export default router;