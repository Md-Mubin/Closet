import express from 'express';
import { Review as Model, reviewSettings as settings } from '../../models/index.js';

import softUserRouter from '../../routes/common/softUserRouter.js';
const router = express.Router();

router.use(
	'/',
	softUserRouter({
		Model: Model,
		settings: settings,
		permission: 'review',
	})
);
// if other endpoint comes after / , then it goes here
// like this --> /blog
export default router;
