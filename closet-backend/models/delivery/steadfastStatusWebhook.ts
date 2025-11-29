import { Response } from 'express';
import { Delivery, Order, getErrorMessage } from '../../imports.js';

// {
//     "notification_type": "tracking_update",
//     "consignment_id": 12345,
//     "invoice": "INV-67890",
//     "tracking_message": "Package arrived at the sorting center.",
//     "updated_at": "2025-03-02 13:15:00"
// }

const steadfastStatusWebhook = async (req: any, res: Response): Promise<Response> => {
	try {
		const {
			notification_type,
			consignment_id,
			invoice,
			cod_amount,
			status,
			delivery_charge,
			tracking_message,
		} = req.body;

		console.log('Steadfast Webhook Params:', req.body);

		if (!consignment_id) {
			return res.status(400).json({ message: 'consignment_id is required' });
		}

		// Find the delivery by consignment_id

		const data = await Delivery.findOne({ consignmentId: consignment_id });

		if (!data) {
			return res.status(404).json({ message: 'Delivery Not Found' });
		}

		data.status = status || data.status;
		data.trackingMessage = tracking_message || data.trackingMessage;
		data.codReceived = cod_amount || data.codReceived;
		data.deliveryCharge = delivery_charge || data.deliveryCharge;
		await data.save();

		return res.status(200).json({ message: `Document Updated Successfully`, id: data._id, data });
	} catch (error: any) {
		const message = getErrorMessage(error);
		return res.status(500).json({ message });
	}
};

export default steadfastStatusWebhook;
