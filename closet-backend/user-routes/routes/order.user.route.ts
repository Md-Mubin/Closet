// Import necessary modules from their respective files
import express from 'express';
import constructConfig from '../../lib/configurator/constructConfig.js';

import {
	deleteDocument,
	getFilters,
	createDocument,
	updateDocument,
	getAllDocuments,
	getDocumentById,
	getDocumentToEditById,
	duplicateDocument,
	updateManyDocuments,
	exportDocument,
	getCount,
} from '../../controllers/common/index.js';
import addUserOrder from '../../controllers/order/addUserOrder.controller.js';
import getOrderTotal from '../../controllers/order/getOrderTotal.js';
import Order, { settings } from '../../models/order/order.model.js';

import {
	myData,
	userProtect as protect,
	sort,
	query,
	softProtect,
} from '../../middleware/index.js';
import { checkProductOrderStatus } from '../../controllers/index.js';
import verifyCoupon from '../../app-route/middlewares/verifyCoupon.controller.js';
import getDocumentByField from '../../controllers/common/getDocuemntByField.js';

// Initialize a new router
const router = express.Router();

const config = constructConfig({
	model: Order,
	config: settings,
});

router.post('/', softProtect, addUserOrder);
router.get('/:id', softProtect, getDocumentById({ model: Order }));
router.get('/product-status/:productId', protect, checkProductOrderStatus);
router.get('/get-document/:field/:value', getDocumentByField({ model: Order }));

router.post('/cart-total', getOrderTotal);
// logged in users
router.get(
	'/',
	protect,
	myData({ field: 'customer' }),
	sort,
	query(config.FILTER_OPTIONS),
	getAllDocuments(config.QUERY_OPTIONS)
);
// guest uers
router.get('/:orderId', getDocumentById({ model: Order }));
router.post('/verify/coupon', verifyCoupon);

export default router;
