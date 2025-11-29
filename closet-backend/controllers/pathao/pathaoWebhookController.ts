import { Order } from '../../imports.js';
import OrderDeliveryResponse from '../../models/pathao/delivery/deliveryOrderResponse.model.js';
// import pathaoWebhookEventModel from '../../models/pathao/delivery/pathaoWebhookEvent.model.js';
export const getMappedStatusFromEvent = (event: string): string | null => {
	const statusMap: { [key: string]: string } = {
		'order.created': 'order-created',
		'order.pickup-requested': 'pickup-requested',
		'order.assigned-for-pickup': 'assigned-for-pickup',
		'order.picked': 'picked',
		'order.pickup-failed': 'pickup-failed',
		'order.pickup-cancelled': 'pickup-cancelled',
		'order.at-the-sorting-hub': 'at-the-sorting-hub',
		'order.received-at-last-mile-hub': 'received-at-last-mile-hub',
		'order.assigned-for-delivery': 'assigned-for-delivery',
		'order.delivered': 'delivered',
		'order.partial-delivery': 'partial-delivery',
		'order.delivery-failed': 'delivery-failed',
		'order.returned': 'returned',
		'order.on-hold': 'on-hold',
		'order.paid-return': 'paid-return',
	};

	return statusMap[event] || null;
};
const updateOrderStatus = async (
	merchant_order_id?: any,
	mappedStatus?: any,
	updated_at?: any,
	timestamp?: any,
	delivery_fee?: any,
	consignment_id?: any,
	store_id?: any,
	reason?: any
): Promise<boolean> => {
	try {
		const order = await OrderDeliveryResponse.findOne({
			merchant_order_id: merchant_order_id,
		});

		if (!order) {
			throw new Error(`Order with ID ${merchant_order_id} not found.`);
		}

		// Update order status and reason (if applicable)
		order.order_status = mappedStatus;

		if (reason) {
			order.cancellation_reason = reason;
		}

		await order.save();

		// console.log(`Order ${orderId} updated to status ${status}`);
		return true;
	} catch (error) {
		console.error(`Failed to update order ${merchant_order_id}:`, error);
		return false;
	}
};

const pathaoWebhookController = async (req: any, res: any) => {
	try {
		const eventData = req.body;
		// console.log('Received Webhook Event:', eventData);
		//PathaoWebhookEvent
		// const storedEvent = new pathaoWebhookEventModel({
		//  payload: eventData,
		// });
		// await storedEvent.save();
		const {
			invoice_id,
			consignment_id,
			merchant_order_id,
			store_id,
			event,
			updated_at,
			timestamp,
			delivery_fee,
			collected_amount,
			reason,
		} = eventData;
		if (!merchant_order_id || !event) {
			return res.status(400).json({ message: 'Missing required fields' });
		}
		const mappedStatus = getMappedStatusFromEvent(event);

		if (!mappedStatus) {
			console.warn(`Unhandled Pathao event: ${event}`);
			return res.status(400).json({ message: `Unhandled event: ${event}` });
		}
		// update the order model status if it is delivered or returned // returned
		const order = await Order.findById(merchant_order_id);
		console.log('order:',order)
		if (!order) {
			return res.status(404).json({ message: 'Order not found' });
		  }
		  
		if (mappedStatus == 'delivered') {
			// update order status
			order.status = 'delivered'
			await order?.save();
		}

		if (mappedStatus == 'returned') {
			// update order status
			order.status = 'pending-return'
			await order?.save();
		}
		// update order status
		const updateSuccess = await updateOrderStatus(
			merchant_order_id,
			mappedStatus,
			updated_at,
			timestamp,
			delivery_fee,
			consignment_id,
			store_id,
			reason
		);
		if (!updateSuccess) {
			// If update failed for some reason, return error response
			return res
				.status(400)
				.json({ message: 'Failed to process order update' });
		}
		return res
			.status(202)
			.header(process.env.PATHAO_WEBHOOK_HEADER, process.env.WEBHOOK_SECRET)
			.json({ message: 'Webhook Received Successfully' });
	} catch (e: any) {
		console.error('Error:', e);
		return res.status(500).json({ message: e.message });
	}
};

export default pathaoWebhookController;
