import { Request, Response } from 'express';
import axios from 'axios';
import { Order, Delivery } from '../../imports.js';

interface SteadfastDeliveryRequest {
	orderId: string;
	recipient_name: string;
	recipient_phone: string;
	recipient_address: string;
	cod_amount: number;
	note?: string;
}

interface SteadfastApiResponse {
	status: number;
	message: string;
	data?: {
		tracking_code: string;
		invoice_id: string;
		consignment_id: number;
	};
}

export const createSteadfastDelivery = async (req: Request, res: Response) => {
	try {
		const { id, name, phone, address, amount, note } = req.body;

		// Find the order
		const order = await Order.findById(id).populate('customer');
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

		const steadfastApiKey = process.env.STEADFAST_API_KEY;
		const steadfastSecretKey = process.env.STEADFAST_SECRET_KEY;

		if (!steadfastApiKey || !steadfastSecretKey) {
			return res.status(400).json({
				success: false,
				message:
					'Steadfast API credentials not configured. Please set STEADFAST_API_KEY and STEADFAST_SECRET_KEY environment variables.',
			});
		}

		// Prepare Steadfast API payload
		const steadfastPayload = {
			invoice: `${order._id}_${order?.invoice}`,
			recipient_name: name,
			recipient_phone: phone,
			recipient_address: address,
			cod_amount: amount,
			note: note || `Order ${order.invoice} delivery`,
		};

		// Call Steadfast API
		const steadfastResponse: any = await axios.post<any>(
			'https://portal.packzy.com/api/v1/create_order',
			steadfastPayload,
			{
				headers: {
					'Api-Key': steadfastApiKey,
					'Secret-Key': steadfastSecretKey,
					'Content-Type': 'application/json',
				},
			}
		);

		// Check if Steadfast API call was successful
		if (steadfastResponse.data.status !== 200) {
			return res.status(400).json({
				success: false,
				message: `Steadfast API error: ${steadfastResponse.data.message}`,
				steadfastError: steadfastResponse.data,
			});
		}

		// Create delivery record
		const delivery = new Delivery({
			invoice: order.invoice,
			deliveryInvoice: steadfastResponse?.data?.consignment?.invoice,
			consignmentId: steadfastResponse?.data?.consignment?.consignment_id,
			status: steadfastResponse?.data?.consignment?.status,
			order: order._id,
			trackingId: steadfastResponse?.data?.consignment?.tracking_code,
			receiveAmount: steadfastResponse?.data?.consignment?.cod_amount,
			trackingUrl: `https://steadfast.com.bd/t/${steadfastResponse?.data?.consignment?.tracking_code}`,
			deliveryCompany: 'Steadfast',
			note: note || `Steadfast delivery for order ${order.invoice}`,
			tags: ['steadfast'],
			deliveryResponse: steadfastResponse?.data?.consignment,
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
				steadfastResponse: {
					tracking_code: steadfastResponse.data.data?.tracking_code,
					invoice_id: steadfastResponse.data.data?.invoice_id,
					consignment_id: steadfastResponse.data.data?.consignment_id,
				},
			},
		});
	} catch (error: any) {
		console.error('Error creating Steadfast delivery:', error);

		// Handle axios errors specifically
		if (error.response?.data) {
			return res.status(500).json({
				success: false,
				message: 'Failed to create Steadfast delivery',
				error: error.response.data,
				steadfastError: true,
			});
		}

		res.status(500).json({
			success: false,
			message: 'Internal server error while creating Steadfast delivery',
			error: error.message,
		});
	}
};

export default createSteadfastDelivery;
