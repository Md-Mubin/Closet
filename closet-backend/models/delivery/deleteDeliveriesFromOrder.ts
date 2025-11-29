import { Response } from 'express';
import { Delivery, Order, getErrorMessage } from '../../imports.js';

const deleteDeliveriesFromOrder = async (req: any, res: Response): Promise<Response> => {
	try {
		const { id } = req.params;

		const data = await Delivery.findById(id);

		if (!data) {
			return res.status(404).json({ message: 'Delivery Not Found' });
		}

		const order = await Order.findByIdAndUpdate(
			data?.order,
			{
				$unset: { delivery: 1 },
				$set: { status: 'ready_to_ship' },
			},
			{ new: true }
		);

		// Soft delete: mark as deleted

		data.status = 'deleted';
		await data.save();

		return res.status(200).json({ message: `Document Deleted Successfully`, id: id });
	} catch (error: any) {
		const message = getErrorMessage(error);
		return res.status(500).json({ message });
	}
};

export default deleteDeliveriesFromOrder;
