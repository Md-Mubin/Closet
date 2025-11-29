import { Response } from 'express';
import Order from '../../models/order/order.model.js';
import { Payment } from '../../imports.js';

const acknowkedgePayment = async (req: any, res: Response): Promise<Response> => {
	const { id } = req.params;
	const { status, orderStatus } = req.body;

	try {
		// Validate required fields
		const findPayment = await Payment.findById(id);
		if (!findPayment) {
			return res.status(404).json({ message: 'Payment not found' });
		}

		findPayment.status = status || 'received';
		const findOrder = await Order.findOne({ invoice: findPayment.invoice });

		if (!findOrder) {
			return res.status(404).json({ message: 'Order not found for this payment' });
		}

		findOrder.status = orderStatus || 'confirmed';
		await findOrder.save();
		await findPayment.save();

		return res.status(200).json({
			message: 'Payment and Order status updated successfully',
			payment: findPayment,
			order: findOrder,
		});
	} catch (e: any) {
		return res.status(500).json({
			message: e.message || 'Payment acknowledgment failed',
			error: process.env.NODE_ENV === 'development' ? e.stack : undefined,
		});
	}
};

export default acknowkedgePayment;
