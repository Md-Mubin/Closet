import { visitorCountController } from '../controllers/index.js';
import {
	authRoute,
	categoryRoute,
	productRoute,
	customerRoute,
	orderRoute,
	permissionRoute,
	userRoute,
	uploadRoute,
	collectionRoute,
	feedbackRoute,
	qrRoute,
	roleRoute,
	expenseRoute,
	expenseCategoryRoute,
	brandRoute,
	adjustmentRoute,
	paymentRoute,
	invoiceRoute,
	returnRoute,
	deliveryRoute,
	ledgerRoute,
	supplierRoute,
	groupRoute,
	purchaseRoute,
	couponRoute,
	smsRoute,
	assetRoute,
	paymentAccountRoute,
	locationRoute,
	staffRoute,
	inventoryRoute,
	transferRoute,
	courierRoute,
	bannerSellerRoute,
	bannerSellerV2Route,
} from '../routes/index.js';
import express from 'express';
import { reviewRoute } from '../user-routes/index.js';
import {
	Banner,
	BannerSettings,
	Brand,
	brandSettings,
	Category,
	categorySettings,
	Color,
	colorSettings,
	commonRouter,
	Content,
	contentSettings,
	Coupon,
	couponSettings,
	paginate,
	protect,
	Review,
	reviewSettings,
	Seo,
	seoSettings,
	Size,
	sizeSettings,
} from '../imports.js';
import getInventory from '../models/inv/getInventory.controller.js';
// import contentRoute from './contents.route.js';

const router = express.Router();

router.use('/auth', authRoute);
router.use(
	'/brands',
	commonRouter({
		Model: Brand,
		settings: brandSettings,
		permission: 'brand',
	})
);

router.use(
	'/categories',
	commonRouter({
		Model: Category,
		settings: categorySettings,
		permission: 'category',
	})
);

router.use(
	'/contents',
	commonRouter({
		Model: Content,
		settings: contentSettings,
		permission: 'content',
	})
);
router.use(
	'/seo',
	commonRouter({
		Model: Seo,
		settings: seoSettings,
		permission: 'content',
	})
);

router.use(
	'/colors',
	commonRouter({
		Model: Color,
		settings: colorSettings,
		permission: 'attribute',
	})
);

router.use(
	'/sizes',
	commonRouter({
		Model: Size,
		settings: sizeSettings,
		permission: 'attribute',
	})
);

router.use(
	'/coupons',
	commonRouter({
		Model: Coupon,
		settings: couponSettings,
		permission: 'coupon',
	})
);

router.use(
	'/banners',
	commonRouter({
		Model: Banner,
		settings: BannerSettings,
		permission: 'content',
	})
);

router.get('/inventory', protect, paginate, getInventory());
router.use('/adjustments', adjustmentRoute);

router.use('/banners-v2', bannerSellerV2Route);

router.use('/products', productRoute);

router.use('/customers', customerRoute);
router.use('/deliveries', deliveryRoute);

router.use('/collections', collectionRoute);
router.use('/orders', orderRoute);
router.use('/roles', roleRoute);
router.use('/permissions', permissionRoute);
router.use('/users', userRoute);
router.use('/payments', paymentRoute);

router.use('/expenses', expenseRoute);
router.use('/expense-categories', expenseCategoryRoute);

router.use('/upload', uploadRoute);
router.use('/feedbacks', feedbackRoute);
router.use('/qr', qrRoute);
router.use('/invoices', invoiceRoute);
router.use('/returns', returnRoute);

router.use('/ledgers', ledgerRoute);
router.use('/suppliers', supplierRoute);
router.use('/groups', groupRoute);
router.use('/purchases', purchaseRoute);
router.use('/sms', smsRoute);
router.use('/assets', assetRoute);
router.use('/payment-accounts', paymentAccountRoute);

router.use('/locations', locationRoute);
router.use('/staffs', staffRoute);
router.use('/inventories', inventoryRoute);
router.use('/transfers', transferRoute);

router.use('/couriers', courierRoute);
router.use('/visitors/get/count', visitorCountController);

router.use(
	'/reviews',
	commonRouter({
		Model: Review,
		settings: reviewSettings,
		permission: 'review',
	})
);

export default router;
