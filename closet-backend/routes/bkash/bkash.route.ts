import express from 'express';
import {
	payment_create,
	call_back,
	// refund,
} from '../../controllers/bkash/payment.controller.js';
import { bkash_auth } from '../../middleware/bkash.middleware.js';
import { protect } from '../../middleware/userAuth.middleware.js';
// import { protect } from '../../middleware/auth.middleware.js';
const router = express.Router();
// access token
router.route('/make-payment').post(protect, bkash_auth, payment_create);
router.route('/callback').get(bkash_auth, call_back);

// router.route('/webhook').post(pathaoWebhookController);
// router.get('/model/:id/:type', getModelKeys);
export default router;
