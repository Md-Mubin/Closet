import { Order } from '../../models/index.js';

// controllers/orderController.js
export const checkProductOrderStatus = async (req: any, res: any) => {
	try {
		const { productId } = req.params;
		const userId = req.user._id;
// console.log('user id:', userId)
		// Find orders where this product was delivered or returned
		const orders = await Order.find({
			'items._id': productId,
			customer: userId,
			$or: [{ status: 'delivered' }, { status: 'returned' }],
		}).sort({ orderDate: -1 }); // Sort by most recent first

		if (orders.length === 0) {
			return res.json({
				hasOrdered: false,
				statuses: {
					delivered: false,
					returned: false,
				},
			});
		}

		// Check specific statuses
		const delivered = orders.some(order => order.status === 'delivered');
		const returned = orders.some(order => order.status === 'returned');

		// Get the most recent order date
		const lastOrderDate = orders[0].orderDate;

		return res.json({
			hasOrdered: true,
			statuses: {
				delivered,
				returned,
			},
			lastOrderDate,
		});
	} catch (error) {
		console.error('Error checking product order status:', error);
		res.status(500).json({ message: 'Server error checking product status' });
	}
};
