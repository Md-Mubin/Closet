import axios from 'axios';
import { getValue, setValue } from 'node-global-storage';
import { v4 as uuidv4 } from 'uuid';
import { Order, Product } from '../../models/index.js';
import sendMail from '../mail/sendMail.controller.js';

const bkashHeaders = async (): Promise<Record<string, string>> => {
	const token = getValue('id_token');
	return {
		'Content-Type': 'application/json',
		Accept: 'application/json',
		authorization: String(token),
		'x-app-key': String(process.env.BKASH_CHECKOUT_URL_APP_KEY),
	};
};
// prepared order payment data
let orderData: any;
let cartItems: any;
let userEmail: any;
// Create payment
export const payment_create = async (req: any, res: any) => {
	const { cart, address, isPaid, paymentMethod, paymentAmount, status } =
		req.body;
	console.log('payment amount:', paymentAmount);
	try {
		const amount = cart.total + cart.shipping;
		cartItems = cart.items;
		userEmail = req.user.email;
		orderData = {
			// store: (req as any).store,
			user: (req as any).user._id,
			items: cart.items,
			total: cart.total,
			vat: cart.vat,
			subTotal: cart.subTotal,
			coupon: cart.couponId,
			isPaid: false,
			address,
			origin: 'website',
			status: status || 'pending',
			paymentMethod,
			customer: req.user._id,
			orderDate: Date.now(),
			paymentAmount,
			paidAmount: paymentAmount,
			shippingCharge: cart.shipping,
			dueAmount: isPaid ? 0 : Number(cart?.total) - Number(paymentAmount || 0),
			discount: cart.discount,
		};

		const { data } = await axios.post(
			process.env.BKASH_SANDBOX_CREATE_PAYMENT ||
				(() => {
					throw new Error('BKASH_SANDBOX_CREATE_PAYMENT is not defined');
				})(),
			{
				mode: '0011',
				payerReference: ' ',
				callbackURL: process.env.BKASH_CALLBACK_URL,
				amount: paymentAmount,
				currency: 'BDT',
				intent: 'sale',
				merchantInvoiceNumber: 'Inv' + uuidv4().substring(0, 5),
			},
			{
				headers: await bkashHeaders(),
			}
		);
		return res.status(200).json({ bkashURL: data.bkashURL });
	} catch (error) {
		return res.status(401).json({ error: (error as Error).message });
	}
};

// Callback after payment
export const call_back = async (req: any, res: any) => {
	const { paymentID, status } = req.query;
	if (status === 'cancel' || status === 'failure') {
		return res.redirect(
			`${process.env.REDIRECT_BASE_URL}/bkash-payment/error?message=${status}`
		);
	}

	if (status === 'success') {
		try {
			const { data } = await axios.post(
				process.env.BKASH_SANDBOX_EXECUTE_PAYMENT ||
					(() => {
						throw new Error('BKASH_SANDBOX_EXECUTE_PAYMENT is not defined');
					})(),
				{ paymentID },
				{
					headers: await bkashHeaders(),
				}
			);

			if (data && data.statusCode === '0000') {
				const completeOrder = {
					...orderData,
					isPaid: true,
					dueAmount: 0,
					status: 'pending',
				};
				const completeOrderData = new Order(completeOrder);
				const saved = await completeOrderData.save();
				// send mail abuot this order userEmail
				sendMail({
					title: 'DDONG',
					to: userEmail,
					subject: 'Order Placed',
					body: `Thank you for shopping with DDONG! Your order has been successfully placed, and we’ve received your payment. We’ll process it shortly!. Invoice Details: ${process.env.WEBSITE}/invoice/${saved._id}. Invoice id: ${saved.invoice}, Total: ${saved.total}.`,
				});

				// Reduce stock of items
				for (const item of cartItems) {
					const product = await Product.findById(item._id);
					if (product) {
						product.stock = product.stock - item.qty;
						await product.save();
					}
				}
				return res.redirect(
					`${process.env.REDIRECT_BASE_URL}/bkash-payment/success`
				);
			} else {
				return res.redirect(
					`${process.env.REDIRECT_BASE_URL}/error?message=${data.statusMessage}`
				);
			}
		} catch (error) {
			return res.redirect(
				`${process.env.REDIRECT_BASE_URL}/bkash-payment/error?message=${(error as Error).message}`
			);
		}
	}
};

// // Refund API
// export const refund = async (req: any, res: any) => {
// 	const { trxID } = req.params;

// 	try {
// 		const payment = await BkashPayment.findOne({ trxID });

// 		const { data } = await axios.post(
// 			process.env.bkash_refund_transaction_url,
// 			{
// 				paymentID: payment.paymentID,
// 				amount: payment.amount,
// 				trxID,
// 				sku: 'payment',
// 				reason: 'cashback',
// 			},
// 			{
// 				headers: await bkashHeaders(),
// 			}
// 		);

// 		if (data && data.statusCode === '0000') {
// 			return res.status(200).json({ message: 'refund success' });
// 		} else {
// 			return res.status(404).json({ error: 'refund failed' });
// 		}
// 	} catch (error) {
// 		return res.status(404).json({ error: 'refund failed' });
// 	}
// };

// module.exports = {
// 	payment_create,
// 	call_back,
// 	refund,
// };
