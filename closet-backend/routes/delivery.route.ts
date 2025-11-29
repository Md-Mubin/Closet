// Import necessary modules from their respective files
import express from 'express';

import {
	constructConfig,
	hasPermission,
	ifExists,
	validate,
	query,
	sort,
	getDocumentById,
	getAllDocuments,
	updateDocument,
	createDocument,
	getFilters,
	deleteDocument,
	getCount,
	protect,
	exportDocument,
	updateManyDocuments,
	duplicateDocument,
	getDocumentToEditById,
	constructPermissions,
	getSum,
	isExpired,
} from '../imports.js';
import { Delivery, deliverySettings } from '../models/index.js';
import createSteadfastDelivery from '../models/delivery/createSteadfastDelivery.js';
import deleteDeliveriesFromOrder from '../models/delivery/deleteDeliveriesFromOrder.js';
import steadfastStatusWebhook from '../models/delivery/steadfastStatusWebhook.js';
import createPathaoDelivery from '../models/delivery/createPathaoDelivery.js';
import pathaoWebhook from '../models/delivery/pathaoWebhook.js';

// Initialize a new router
const router = express.Router();

const config = constructConfig({
	model: Delivery,
	config: deliverySettings,
});

const permissions = constructPermissions('delivery');

// Define common middleware
const postMiddleware = [
	protect,
	isExpired,
	validate(config.VALIDATORS.POST),
	ifExists(config.EXIST_OPTIONS),
	hasPermission([permissions.create]),
];

const copyMiddleware = [protect, hasPermission([permissions.create])];

const commonMiddleware = [
	protect,
	sort,
	query(config.FILTER_OPTIONS),
	hasPermission([permissions.read]),
];
const updateMiddleware = [
	protect,
	validate(config.VALIDATORS.UPDATE),
	hasPermission([permissions.update]),
];

const exportMiddleware = [protect, hasPermission([permissions.read])];
const countMiddleware = [protect, query(config.FILTER_OPTIONS)];
const deleteMiddleware = [protect, hasPermission([permissions.delete])];
const getByIdMiddleware = [protect, hasPermission([permissions.view])];

// Define the routes for the product store
router
	.route('/')
	.get(...commonMiddleware, getAllDocuments(config.QUERY_OPTIONS))
	.post(...postMiddleware, createDocument(config.MODEL));

router.post('/steadfast', protect, hasPermission([permissions.create]), createSteadfastDelivery);
router.post('/pathao', createPathaoDelivery);

router.post('/steadfast-status-webhook', steadfastStatusWebhook);
router.post('/pathao-webhook', pathaoWebhook);

router.delete(
	'/order/:id',
	protect,
	hasPermission([permissions.delete]),
	deleteDeliveriesFromOrder
);

router
	.route('/:id')
	.get(...getByIdMiddleware, getDocumentById(config.QUERY_OPTIONS))
	.put(...updateMiddleware, updateDocument(config.EDITS))
	.delete(...deleteMiddleware, deleteDocument(config.MODEL));

router.get('/get/filters', getFilters(config.FILTER_LIST));
router.get('/get/count', ...countMiddleware, getCount(config.MODEL));
router.post(
	'/export/csv',
	...exportMiddleware,
	exportDocument({ model: config.MODEL, populate: config.POPULATE })
);

router.put('/update/many', ...updateMiddleware, updateManyDocuments(config.EDITS));
router.put('/copy/:id', ...copyMiddleware, duplicateDocument({ model: config.MODEL }));
router.get('/edit/:id', ...getByIdMiddleware, getDocumentToEditById(config.MODEL));

router.get('/get/sum/:field', ...countMiddleware, getSum(config.MODEL));

// Export the router
export default router;
