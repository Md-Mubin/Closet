import { Request, Response } from 'express';
import axios from 'axios';
import { Order, Delivery } from '../../imports.js';

const issueTokenFromRefresh = async () => {
	try {
		const response = await axios.post(
			`${process.env.PATHAO_BASE_URL}/aladdin/api/v1/issue-token`,
			{
				client_id: process.env.PATHAO_API_KEY,
				client_secret: process.env.PATHAO_SECRET_KEY,
				grant_type: 'refresh_token',
				refresh_token: process.env.PATHAO_REFRESH_TOKEN,
			},
			{
				headers: {
					'Content-Type': 'application/json',
				},
			}
		);

		return response.data;
	} catch (error: any) {
		console.error('Error issuing token:', error.response?.data || error.message);
		throw error;
	}
};

const issuePathaoToken = async () => {
	try {
		const response = await axios.post(
			`${process.env.PATHAO_BASE_URL}/aladdin/api/v1/issue-token`,
			{
				client_id: process.env.PATHAO_API_KEY,
				client_secret: process.env.PATHAO_SECRET_KEY,
				grant_type: 'password',
				username: process.env.PATHAO_USER_ID,
				password: process.env.PATHAO_PASSWORD,
			},
			{
				headers: {
					'Content-Type': 'application/json',
				},
			}
		);

		return response.data;
	} catch (error: any) {
		console.error('Error issuing token:', error.response?.data || error.message);
		throw error;
	}
};

export const createPathaoDelivery = async (req: Request, res: Response) => {
	try {
		const { id, name, phone, address, amount, note } = req.body;

		const generateToken = await issuePathaoToken();

		// Find the order
		const order: any = await Order.findById(id).populate('customer');
		if (!order) {
			return res.status(404).json({
				success: false,
				message: 'Order not found',
			});
		}

		// Check if order already has a delivery
		if (order.status == 'delivered' || order.status == 'cancelled') {
			return res.status(400).json({
				success: false,
				message: 'Order has been delivered or cancelled already',
			});
		}

		// Prepare Pathao API payload
		const pathaoPayload = {
			store_id: process.env.PATHAO_STORE_ID,
			merchant_order_id: `${order?.invoice}`,
			recipient_name: name,
			recipient_phone: phone,
			recipient_address: address,
			amount_to_collect: amount,
			special_instruction: note || `Order ${order.invoice} delivery`,
			delivery_type: 48,
			item_type: 2,
			item_quantity: order.totalItems,
			item_weight: 0.5,
			item_description: `the is a Cloth item, price- ${order.total}`,
		};

		// Call pathao API
		const pathaoResponse: any = await axios.post<any>(
			`${process.env.PATHAO_BASE_URL}/aladdin/api/v1/orders`,
			pathaoPayload,
			{
				headers: {
					Authorization: `Bearer ${generateToken?.access_token}`,
					'Content-Type': 'application/json',
				},
			}
		);

		// Check if pathao API call was successful
		if (pathaoResponse.data.code !== 200) {
			return res.status(400).json({
				success: false,
				message: `Pathao API error: ${pathaoResponse.data.message}`,
				pathaoError: pathaoResponse.data,
			});
		}

		// Create delivery record
		const delivery = new Delivery({
			invoice: order.invoice,
			deliveryInvoice: order.invoice,
			consignmentId: pathaoResponse?.data?.data?.consignment_id,
			status: pathaoResponse?.data?.data?.order_status,
			order: order._id,
			trackingId: pathaoResponse?.data?.data?.consignment_id,
			receiveAmount: order?.dueAmount,
			trackingUrl: `https://merchant.pathao.com/tracking?consignment_id=${pathaoResponse?.data?.data?.consignment_id}&phone=${phone}`,
			deliveryCompany: 'Pathao',
			deliveryCharge: pathaoResponse?.data?.data?.delivery_fee,
			note: note || `Pathao delivery for order ${order.invoice}`,
			tags: ['pathao'],
			deliveryResponse: pathaoResponse?.data?.data,
		});

		await delivery.save();

		// Update order with delivery reference and tracking info
		order.delivery = delivery._id as any;
		order.status = 'pending_pickup'; // Update order status to pending_pickup
		await order.save();

		res.status(201).json({
			success: true,
			message: 'Steadfast delivery created successfully',
			data: {
				delivery: {
					id: delivery._id,
					invoice: delivery.invoice,
					trackingId: delivery.trackingId,
					trackingUrl: delivery.trackingUrl,
					status: delivery.status,
					deliveryCompany: delivery.deliveryCompany,
				},
				pathaoResponse: {
					consignment_id: pathaoResponse?.data?.data?.consignment_id,
				},
			},
		});
	} catch (error: any) {
		console.error('Error creating Pathao delivery:', error);

		// Handle axios errors specifically
		if (error.response?.data) {
			return res.status(500).json({
				success: false,
				message: 'Failed to create Pathao delivery',
				error: error.response.data,
				pathaoError: true,
			});
		}

		res.status(500).json({
			success: false,
			message: 'Internal server error while creating Pathao delivery',
			error: error,
		});
	}
};

export default createPathaoDelivery;
