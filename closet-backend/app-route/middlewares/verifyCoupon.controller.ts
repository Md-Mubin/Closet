import { Request, Response } from 'express';

// import { ProductType } from '../../lib/types/model.types.js';

import Order from '../../models/order/order.model.js';
import Product from '../../models/products/products.model.js';
import Coupon from '../../models/coupon/coupon.model.js';

const verifyCoupon = async (req: Request, res: Response): Promise<Response> => {
	try {
		const { coupon, total } = req.body;

		// Add at the beginning
		if (!coupon || !total) {
			return res.status(400).json({ message: 'Coupon code is required' });
		}

		const couponData = await Coupon.findOne({
			code: coupon,
			isActive: true,
			validTill: { $gte: new Date() },
		});

		if (!couponData)
			return res
				.status(400)
				.json({ message: `Sorry, this coupon is no longer valid or has expired` });

		// const orders = await Order.countDocuments({
		// 	user: (req as any).user._id,
		// 	coupon: couponData._id,

		// });

		// if (orders >= couponData.maxUsePerUser)
		// 	return res
		// 		.status(400)
		// 		.json({ message: `Coupon ${coupon} has been used maximum number of times` });

		const totalCouponUse = await Order.countDocuments({
			couponCode: couponData.code,
		});

		if (totalCouponUse >= couponData.maxUse)
			return res
				.status(400)
				.json({ message: `Sorry, this coupon is no longer valid or has expired` });

		if (total < couponData.minOrderValue)
			return res.status(400).json({
				message: `Minimum purchase amount for coupon ${coupon} is ৳${couponData.minOrderValue}`,
			});

		let discountAmount = 0;
		if (couponData.isFlat) {
			discountAmount = couponData.maxAmount;
		} else {
			discountAmount = (total * couponData.percentage) / 100;
			if (discountAmount > couponData.maxAmount) {
				discountAmount = couponData.maxAmount;
			}
		}

		return res.status(200).json({ coupon: couponData, discountAmount });
	} catch (e: any) {
		console.error(e.message);
		return res.status(500).json({ message: e.message });
	}
};

export default verifyCoupon;
