import express from 'express';
import { Banner as Model, BannerSettings as settings } from '../models/index.js';
import { commonRouter } from '../imports.js';

const router = express.Router();

router.use(
	'/',
	commonRouter({
		Model: Model,
		settings: settings,
		permission: 'banners',
	})
);

export default router;
