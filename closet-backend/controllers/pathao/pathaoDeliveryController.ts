import { data } from './../../models/role/permissions';
// pathaoLoginController
import axios from 'axios';
import OrderDelivery from '../../models/pathao/delivery/deliveryOrder.model.js';
import OrderDeliveryResponse from '../../models/pathao/delivery/deliveryOrderResponse.model.js';
import { getPathaoToken } from './index.js';

// for caching the pathao token

// Generate Access Token
export const postPathaoPlaceOrder = async (
	data: any,
	token: string
): Promise<any> => {
	// console.log('post:', data);

	try {
		const response = await axios.post(
			`${process.env.PATHAO_BASE_URL}/aladdin/api/v1/orders`,
			{ ...data, store_id: process.env.PATHAO_STORE_ID },
			{
				headers: {
					Authorization: `Bearer ${token}`,
				},
			}
		);
		// console.log('res from post:', response);

		return response;
	} catch (error: any) {
		console.error('Axios error placing Pathao order');

		if (error.response) {
			// The request was made and the server responded with a status code outside the 2xx range
			console.error('Status:', error.response.status);
			console.error('Data:', error.response.data);
			console.error('Headers:', error.response.headers);
		} else if (error.request) {
			// The request was made but no response was received
			console.error('Request:', error.request);
		} else {
			// Something else happened
			console.error('Error Message:', error.message);
		}

		throw new Error(`Error placing order with Pathao: ${error.message}`);
	}
};

const pathaoDeliveryController = async (req: any, res: any) => {
	try {
		const { formData, cityZoneArea } = req.body;
		// console.log('req.body:', req.body);
		const token = await getPathaoToken();
		// console.log('pathao token:', token);
		// console.log('pataho post data:', req.body);

		if (!token) {
			return res
				.status(401)
				.json({ message: 'Authorization token is missing' });
		}

		// Save initial order details (storing delivery info for pathao)
		const orderData = new OrderDelivery({ ...formData,...cityZoneArea,courier: 'Pathao' });
		await orderData.save();

		// save the delivery info to delivery model here (admin:delivery page)

		// Place order using Pathao API
		const pathaoOrderRes = await postPathaoPlaceOrder(formData, token);
		console.log('place prder res:', pathaoOrderRes);
		if (pathaoOrderRes?.status !== 200) {
			console.log('order response:', pathaoOrderRes);
			return;
		}
		// this will be the response from pathao webhook
		// const {
		// 	invoice_id,
		// 	consignment_id,
		// 	merchant_order_id,
		// 	store_id,
		// 	event,
		// 	updated_at,
		// 	timestamp,
		// 	delivery_fee,
		// 	collected_amount,
		// 	reason,
		// } = eventData;
		console.log('place prder res:', pathaoOrderRes);
		if (pathaoOrderRes?.status === 200) {
			// Save Pathao response
			const pathaoResponseData = new OrderDeliveryResponse({
				// ...pathaoOrderRes?.data,
				message: pathaoOrderRes?.data?.message,
				type: pathaoOrderRes?.data?.type,
				consignment_id: pathaoOrderRes?.data?.data?.consignment_id,
				merchant_order_id: pathaoOrderRes?.data?.data?.merchant_order_id,
				order_status: pathaoOrderRes?.data?.data?.order_status,
				delivery_fee: pathaoOrderRes?.data?.data?.delivery_fee,
			});
			console.log('object pathao response', pathaoResponseData);
			await pathaoResponseData.save();
			orderData.pathao_response = pathaoResponseData._id;
			await orderData.save();
			// also save it to Delivery model
			return res.status(200).json({
				message: 'Order delivery initiated',
				orderId: orderData._id,
				pathaoResponseId: pathaoResponseData._id,
				pathaoResponse: pathaoOrderRes?.data,
			});
		} else {
			return res.status(pathaoOrderRes?.status || 500).json({
				message: 'Failed to place order with Pathao',
				error: pathaoOrderRes,
			});
		}
	} catch (e: any) {
		console.log(e);
		return res.status(500).json({ message: 'Internal Server Error' });
	}
};

export default pathaoDeliveryController;
