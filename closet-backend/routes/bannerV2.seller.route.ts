import express from 'express';
import { BannerV2 as Model, BannerV2Settings as settings } from '../models/index.js';
import { commonRouter } from '../imports.js';

const router = express.Router();

router.use(
	'/',
	commonRouter({
		Model: Model,
		settings: settings,
		permission: 'banners-v2',
	})
);

export default router;
