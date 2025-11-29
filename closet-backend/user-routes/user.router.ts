import express from 'express';

import {
	userCategoryRoute,
	userCollectionRoute,
	userProductRoute,
	userAuthRoute,
	userOrder,
	brandRoute,
	reviewRoute,
	userStoreRoute,
} from './index.js';
import { bannerRoute, bannerV2Route, bkashRoute, visitorRouter } from '../routes/index.js';
import { Content, contentSettings, Seo, seoSettings } from '../imports.js';
import commonUserRouter from '../routes/common/commonUserRouter.js';
import Color from '../models/colors/model.js';
import colorSettings from '../models/colors/settings.js';
import Review, { settings as reviewSettings } from '../models/review/review.model.js';
import Size from '../models/sizes/model.js';
import sizeSettings from '../models/sizes/settings.js';
import softUserRouter from '../routes/common/softUserRouter.js';

const router = express.Router();

// count visitor middleware
router.use('/visit-tracker', visitorRouter);

// user routes

router.use(
	'/contents',
	commonUserRouter({
		Model: Content,
		settings: contentSettings,
		permission: 'seo',
	})
);

router.use(
	'/colors',
	commonUserRouter({
		Model: Color,
		settings: colorSettings,
		permission: 'seo',
	})
);

router.use(
	'/reviews',
	softUserRouter({
		Model: Review,
		settings: reviewSettings,
		permission: 'seo',
	})
);

router.use(
	'/sizes',
	commonUserRouter({
		Model: Size,
		settings: sizeSettings,
		permission: 'seo',
	})
);

router.use(
	'/seo',
	commonUserRouter({
		Model: Seo,
		settings: seoSettings,
		permission: 'seo',
	})
);
router.use('/store', userStoreRoute);
router.use('/categories', userCategoryRoute);
router.use('/collections', userCollectionRoute);
router.use('/products', userProductRoute);
router.use('/auth', userAuthRoute);
router.use('/orders', userOrder);
router.use('/brands', brandRoute);
// router.use('/reviews', reviewRoute);
router.use('/banners', bannerRoute);
router.use('/banners-v2', bannerV2Route);
// bkash
router.use('/bkash', bkashRoute);

export default router;
