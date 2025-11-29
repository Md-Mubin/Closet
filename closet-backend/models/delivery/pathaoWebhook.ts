import { Response } from 'express';
import { Delivery, Order, getErrorMessage } from '../../imports.js';

// {
//    consignment_id: "DL121224VS8TTJ",
//    merchant_order_id: "TS-123",
//    updated_at: "2024-12-27 23:49:43",
//    timestamp: "2024-12-27T17:49:43+00:00",
//    store_id: 130820,
//    e: "order.created",
//    delivery_fee: 83.46
// }

const pathaoWebhook = async (req: any, res: Response): Promise<Response> => {
	try {
		const {
			consignment_id,
			event,
			merchant_order_id,
			collected_amount,
			status,
			delivery_fee,
			reason,
		} = req.body;

		console.log('Pathao Webhook Params:', req.body);
		res.setHeader(
			'X-Pathao-Merchant-Webhook-Integration-Secret',
			process.env.PATHAO_WEBHOOK_SECRET || ''
		);

		if (event == 'webhook_integration') {
			console.log('Webhook integration event received');
			return res.status(202).json({ status: 202, message: 'Webhook integration verified' });
		}

		if (!consignment_id) {
			return res.status(400).json({ message: 'consignment_id is required' });
		}

		const data = await Delivery.findOne({ consignmentId: consignment_id });

		if (!data) {
			return res.status(404).json({ message: 'Delivery Not Found' });
		}

		if (event === 'order.pickup-requested') {
			data.status = 'pickup-requested';
		} else if (event === 'order.assigned-for-pickup') {
			data.status = 'assigned-for-pickup';
		} else if (event === 'order.picked') {
			data.status = 'picked-up';
		} else if (event === 'order.pickup-failed') {
			data.status = 'pickup-failed';
		} else if (event === 'order.pickup-cancelled') {
			data.status = 'pickup-cancelled';
		} else if (event === 'order.at-the-sorting-hub') {
			data.status = 'at-the-sorting-hub';
		} else if (event === 'order.in-transit') {
			data.status = 'in-transit';
		} else if (event === 'order.received-at-last-mile-hub') {
			data.status = 'received-at-last-mile-hub';
		} else if (event === 'order.out-for-delivery') {
			data.status = 'out-for-delivery';
		} else if (event === 'order.assigned-for-delivery') {
			data.status = 'assigned-for-delivery';
		} else if (event === 'order.assigned-for-delivery') {
			data.status = 'assigned-for-delivery';
		} else if (event === 'order.delivered') {
			data.status = 'delivered';
			data.codReceived = collected_amount || data.codReceived;
			const order: any = await Order.findOne({ invoice: merchant_order_id });
			order.status = 'delivered';
			order.isDelivered = true;
			await order.save();
		} else if (event === 'order.delivery-failed') {
			data.status = 'delivery-failed';
			data.trackingMessage = reason;
		} else if (event === 'order.partial-delivery') {
			data.status = 'partial-delivery';
			data.trackingMessage = reason;
		} else if (event === 'order.returned') {
			data.status = 'returned';
			data.trackingMessage = reason;
		} else if (event === 'order.on-hold') {
			data.status = 'on-hold';
			data.trackingMessage = reason;
		}

		await data.save();
		res.setHeader(
			'X-Pathao-Merchant-Webhook-Integration-Secret',
			process.env.PATHAO_WEBHOOK_SECRET || ''
		);

		return res.status(200).json({ message: `Document Updated Successfully`, id: data._id, data });
	} catch (error: any) {
		const message = getErrorMessage(error);
		return res.status(500).json({ message });
	}
};

export default pathaoWebhook;
