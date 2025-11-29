// Import necessary modules from their respective files
import express from 'express';
import constructConfig from '../../lib/configurator/constructConfig.js';

import { protect, sort, query, ifExists, validate, hasPermission } from '../../middleware/index.js';
import {
	getFilters,
	getAllDocuments,
	getDocumentById,
	getCount,
} from '../../controllers/common/index.js';

import cancelOrder from '../../controllers/order/cancelOrder.controller.js';
import Category from '../../models/category/category.model.js';
import settings from '../../models/category/category.settings.js';
import getDocumentBySlug from '../../controllers/common/getDocumentBySlug.controller.js';

// Initialize a new router
const router = express.Router();

const config = constructConfig({
	model: Category,
	config: settings,
});

// Define common middleware
const commonMiddleware = [sort, query(config.FILTER_OPTIONS)];
const postMiddleware = [protect, ifExists(config.EXIST_OPTIONS), validate(config.VALIDATORS.POST)];
const updateMiddleware = [
	protect,
	ifExists(config.EXIST_OPTIONS),
	validate(config.VALIDATORS.UPDATE),
];

// Define the routes for the product store
router.route('/').get(...commonMiddleware, getAllDocuments(config.QUERY_OPTIONS));
router.get('/:id', getDocumentById(config.QUERY_OPTIONS));
router.get('/get/slug/:slug', getDocumentBySlug(config.QUERY_OPTIONS));

router.get('/get/filters', protect, getFilters(config.FILTER_LIST));
router.get('/get/count', protect, getCount(config.MODEL));

router.put('/:id/cancel', protect, cancelOrder);

// Export the router
export default router;
