// Import necessary modules from their respective files

import express from 'express';
import {
	BannerV2 as Model,
	BannerV2Settings as settings,
} from '../models/index.js';
import {
	deleteDocument,
	createDocument,
	updateDocument,
	getAllDocuments,
	getDocumentById,
	getDocumentToEditById,
	duplicateDocument,
	exportCsv,
	updateManyDocuments,
	exportPdf,
	getCount,
	getFilters,
} from '../controllers/index.js';

import {
	isExpired,
	hasPermission,
	protect,
	validate,
	paginate,
	filter,
	isExists,
	sortBannerByPriority,
} from '../middleware/index.js';
import { constructPermissions, constructConfig } from '../imports.js';
import { getBannersController } from '../controllers/banner/getBanner.controller.js';

// Define the permissions
const permission = 'banners-v2';

// Initialize a new router
const router = express.Router();

// Construct configuration and permissions
const config = constructConfig({
	model: Model,
	config: settings,
});
const permissions = constructPermissions(permission);

//Define the middlewares
const middlewares = {
	//Middleware for creating a new category
	post: [
		// protect,
		isExpired,
		validate(config.VALIDATORS.POST),
		isExists(config.EXIST_OPTIONS),
		// hasPermission([permissions.create]),
	],
	//Middleware for getting all categories
	getAll: [paginate, filter(config.FILTER_OPTIONS)],
	//Middleware for updating a category
	update: [validate(config.VALIDATORS.UPDATE)],
	//Middleware for updating many categories
	updateMany: [hasPermission([permissions.update])],
	//Middleware for getting a category by ID
	getById: [hasPermission([permissions.read])],
	//Middleware for deleting a category
	delete: [hasPermission([permissions.delete])],
	//Middleware for copying a category
	copy: [hasPermission([permissions.create])],
	// Middleware for getting the count of categories
	count: [protect],
	// Middleware for exporting category data
	export: [protect],
	// Middleware for filtering documents
	filter: [protect],
};

router;
// .route('/')
// .get(...middlewares.getAll, getAllDocuments(config.QUERY_OPTIONS))
// .post(...middlewares.post, createDocument(config.MODEL));

// Define the routes
router
	.route('/')
	.get(...middlewares.getAll, getBannersController)
	.post(...middlewares.post, createDocument(config.MODEL));

//:id is a dynamic parameter that will be extracted from the URL
router
	.route('/:id')
	.get(...middlewares.getById, getDocumentById(config.QUERY_OPTIONS))
	.put(...middlewares.update, updateDocument(config.EDITS))
	.delete(...middlewares.delete, deleteDocument(config.MODEL));

//Find to edit
router.get(
	'/edit/:id',
	...middlewares.getById,
	getDocumentToEditById(config.MODEL)
);

//Update Manu
router.put(
	'/update/many',
	...middlewares.updateMany,
	updateManyDocuments(config.EDITS)
);

//get Filters & count
router.get(
	'/get/filters',
	...middlewares.filter,
	getFilters(config.FILTER_LIST)
);
router.get('/get/count', ...middlewares.count, getCount(config.MODEL));

//Export as CSV and PDF
router.post(
	'/export/csv',
	...middlewares.export,
	exportCsv(config.EXPORT_OPTIONS)
);
router.post(
	'/export/pdf',
	...middlewares.export,
	exportPdf(config.EXPORT_OPTIONS)
);

//Duplicate
router.put(
	'/copy/:id',
	...middlewares.copy,
	duplicateDocument({ model: config.MODEL })
);

// Export the router
export default router;

//////////// import express from 'express';
// import {
// 	Banner as Model,
// 	BannerSettings as settings,
// } from '../models/index.js';
// import { commonRouter, sortBannerByPriority } from '../imports.js';

// const router = express.Router();

// router.use(
// 	'/',
// 	commonRouter({
// 		Model: Model,
// 		settings: settings,
// 		permission: 'banner',
// 		injectMiddleware:{
// 			getAll:[sortBannerByPriority]
// 		}
// 	})
// );

// export default router;
