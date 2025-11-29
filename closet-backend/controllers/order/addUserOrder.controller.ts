import { Response } from 'express';
import Order from '../../models/order/order.model.js';
import Product from '../../models/products/products.model.js';
import sendMail from '../mail/sendMail.controller.js';
import sendSMS from '../util/sendSms.controller.js';
import { Payment } from '../../imports.js';

const addUserOrder = async (req: any, res: Response): Promise<Response> => {
	const {
		items,
		total,
		name,
		email,
		phone,
		address,
		note,
		customer,
		postalCode,
		orderDate,
		status,
		coupon,
		discount,
		isPaid,
		subTotal,
		deliveryCost,
		paymentMethod,
		paymentAmount,
		paidAmount,
		shippingCharge,
		payment,
	} = req.body;

	try {
		// Validate required fields
		if (!items || items.length === 0) {
			return res.status(400).json({ message: 'Order must contain at least one item' });
		}

		if (!address?.name || !address?.phone || !address?.address) {
			return res.status(400).json({
				message: 'Name, phone, and address are required',
			});
		}

		if (!total || total <= 0) {
			return res.status(400).json({ message: 'Invalid order total' });
		}

		// Determine user ID - use authenticated user if available, otherwise null for guest orders
		const userId = req.user?._id || null;
		const customerId = customer || userId;

		// Create order object
		const order = new Order({
			// Use authenticated user if available, otherwise null (guest order)
			user: userId,
			// Use items directly from request body
			items: items,
			total: total,
			// Set defaults for missing fields
			vat: 0,
			subTotal: subTotal || total,
			couponCode: coupon || null,
			discount: discount || 0,
			isPaid: isPaid || false,
			address: {
				name: address?.name,
				email: address?.email,
				phone: address?.phone,
				address: address?.address || '',
				postalCode: postalCode || '',
			},
			origin: 'website',
			district: req.body.district || '',
			division: req.body.division || '',
			status: status || 'pending',
			paymentMethod: payment.method || 'cod', // cash on delivery as default
			customer: customerId, // Can be null for guest orders
			orderDate: orderDate || Date.now(),
			paymentAmount: payment.amount || 0,
			note: note || '',
			paidAmount: paidAmount || 0,
			shippingCharge: shippingCharge, // Free shipping over 1000
			dueAmount: isPaid ? 0 : Number(total) - Number(payment.amount || 0),
		});

		const saved = (await order.save()) as any;

		if (payment && payment.amount > 0) {
			// Record payment details if payment info is provided
			const newPayment = new Payment({
				invoice: saved.invoice,
				amount: payment.amount,
				order: saved._id,
				trnxId: payment.tranxId,
				walletNo: payment.walletNo,
				date: orderDate || new Date().toISOString(),
				paymentMethod: 'bkash',
				status: 'pending',
				account: 'credit',
				...(customer ? { customer: customer } : {}),
			});
			const savedPayment = await newPayment.save();
			saved.paidAmount = payment.amount;
			saved.isPaid = payment.amount >= saved.total;
			saved.dueAmount = saved.total - saved.paidAmount;
			await saved.save();
		}

		// Send confirmation email
		try {
			await sendMail({
				title: 'Closet 24/7 - Order Placed Successfully: Order #' + saved.invoice,
				to: email,
				subject: 'Order Placed Successfully',
				body: `Dear ${name},\n\nThank you for shopping at Closet 24/7. Your order has been placed successfully.\n\nOrder Details:\n- Invoice ID: ${saved.invoice}\n- Order ID: ${saved._id}\n- Total: ৳${saved.total}\n- Status: ${saved.status}\n\nYou can view your invoice at: ${process.env.WEBSITE}/invoice/${saved._id}\n\nThank you for your order!\n\nBest regards,\nCloset 24/7 Team`,
			});
		} catch (emailError) {
			console.error('Failed to send confirmation email:', emailError);
		}

		sendSMS({
			receiver: phone,
			message: `Greetings from Closet 24/7. Your Order has been placed successfully. Order Number #${saved.invoice}. Total: BDT. ${saved.total}. Details: ${process.env.WEBSITE || 'https://closetbd.com'}/o/${saved.invoice}.`,
		});

		for (const item of items) {
			const product = await Product.findById(item._id);
			if (product) {
				if (item?.variantId) {
					const variant = product.variations?.id(item.variantId);
					if (variant) {
						variant.stock = (variant.stock || 0) - item.qty;
					}
				} else {
					product.stock = product.stock - item.qty;
				}
				await product.save();
			}
		}

		return res.status(201).json({
			message: `Order placed successfully`,
			order: saved,
			_id: saved._id,
			invoice: saved.invoice,
		});
	} catch (e: any) {
		console.error('Order creation error:', e);
		return res.status(500).json({
			message: e.message || 'Failed to create order',
			error: process.env.NODE_ENV === 'development' ? e.stack : undefined,
		});
	}
};

export default addUserOrder;
