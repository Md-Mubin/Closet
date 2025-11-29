import mongoose, { Schema } from 'mongoose';

const schema = new Schema<any>(
	{
		message: {
			type: String,
		},
		type: {
			type: String,
		},
		consignment_id: {
			type: String,
		},
		merchant_order_id: {
			type: String,
		},
		order_status: {
			type: String,
		},
		delivery_fee: {
			type: String,
		},
		cancellation_reason: {
			type: String,
		},
	},
	{
		timestamps: true,
	}
);

const OrderDeliveryResponse = mongoose.model<any>('OrderDeliveryResponse', schema);
export default OrderDeliveryResponse;
export { default as settings } from './deliveryResponse.settings.js';

// import mongoose, { Schema } from 'mongoose';

// const schema = new Schema<any>(
// 	{
// 		pathao_response: {
// 			type: Object,
// 		},
// 	},
// 	{
// 		timestamps: true,
// 	}
// );

// const PlaceOrderResponse = mongoose.model<any>('PlaceOrderResponse', schema);
// export default PlaceOrderResponse;
// message: pathaoOrderRes?.data?.message,
// 					type: pathaoOrderRes?.data?.type,
// 					consignment_id: pathaoOrderRes?.data?.data?.consignment_id,
// 					merchant_order_id: pathaoOrderRes?.data?.data?.merchant_order_id,
// 					order_status: pathaoOrderRes?.data?.data?.order_status,
// 					delivery_fee: pathaoOrderRes?.data?.data?.delivery_fee,
