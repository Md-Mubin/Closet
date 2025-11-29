import express from 'express';
// import { pathaoLoginController } from '../../controllers';
import {
	getModelKeys,
	pathaoAddressController,
	pathaoAreaController,
	pathaoCityController,
	pathaoDeliveryController,
	pathaoLoginController,
	pathaoWebhookController,
	pathaoZoneController,
} from '../../controllers/index.js';
import pathaoOrderDeliveryController from '../../controllers/pathao/pathaoOrderDelivery.controller.js';

const router = express.Router();
// access token
router.route('/pathao-login').post(pathaoLoginController);

// place order
router.route('/deliveries').post(pathaoDeliveryController);

// get city
router.route('/get-cities').get(pathaoCityController);
// get zone
router.route('/get-zones').get(pathaoZoneController);
// get area
router.route('/get-areas').get(pathaoAreaController);
//
router.route('/find-address').post(pathaoAddressController);
//
router.route('/pathao-order-delivery/:id').get(pathaoOrderDeliveryController);

router.route('/webhook').post(pathaoWebhookController);
router.get('/model/:id/:type', getModelKeys);
export default router;
