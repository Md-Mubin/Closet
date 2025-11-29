import mongoose, { Types, Schema } from 'mongoose';

const schema = new Schema<any>(
	{
		store_id: {
			type: String,
		},
		merchant_order_id: {
			type: String,
			// required: [true, 'store id is required'],
		},
		recipient_name: {
			type: String,
			required: [true, 'Recipient name secret is required'],
		},
		recipient_phone: {
			type: String,
			required: [true, 'Recipient phone is required'],
		},
		recipient_address: {
			type: String,
			required: [true, 'Recipient address is required'],
		},

		recipient_city: {
			type: String,
			required: [true, 'Recipient city is required'],
		},
		recipient_zone: {
			type: String,
			required: [true, 'Recipient zone is required'],
		},
		city: {
			type: String,
		},

		zone: {
			type: String,	
		},
		area: {
			type: String,
		},
		recipient_area: {
			type: String,
			// not required
			// This field is provided by merchant and not changeable. Parcel receivers area_id
		},
		delivery_type: {
			type: String,
			required: [true, 'Delivery typeis required'],
			//48 for Normal Delivery, 12 for On Demand Delivery
		},
		item_type: {
			type: String,
			required: [true, 'Item type is required'],
		},
		item_quantity: {
			type: Number,
			required: [true, 'Item quantity is required'],
		},
		item_weight: {
			type: Number,
			required: [true, 'Item weight is required'],
		},
		item_description: {
			type: String,
		},
		amount_to_collect: {
			type: Number,
			required: [true, 'Amount to collect is required'],
		},
		courier: {
			type: String,
			// required: [true, 'Courier Name is required'],
		},
		pathao_response: {
			type: Types.ObjectId,
			ref: 'PlaceOrderResponse',
		},
	},
	{
		timestamps: true,
	}
);

const OrderDelivery = mongoose.model<any>('OrderDelivery', schema);
export default OrderDelivery;
