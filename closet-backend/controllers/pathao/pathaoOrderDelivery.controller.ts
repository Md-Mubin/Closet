import { Request, Response } from 'express';
import { OrderDelivery } from '../../models/index.js';

const pathaoOrderDeliveryController = async (req: Request, res: Response) => {
	try {
		const orderId = req.params.id;
		// OR if you're fetching from your DB
		const deliveryData = await OrderDelivery.findOne({
			merchant_order_id: orderId,
		});
		res.status(200).json({ success: true, deliveryData });
	} catch (error) {
		console.error(error);
		res
			.status(500)
			.json({ success: false, message: 'Failed to fetch delivery info' });
	}
};

export default pathaoOrderDeliveryController;
