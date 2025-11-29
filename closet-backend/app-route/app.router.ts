import express from 'express';

import { categoryRoute, productRoute, orderRoute, otpRoute } from './index.js';

const router = express.Router();

router.use('/categories', categoryRoute);
router.use('/products', productRoute);
router.use('/orders', orderRoute);
router.use('/otp', otpRoute);

export default router;
