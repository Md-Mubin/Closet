import mongoose, { Schema, Types } from 'mongoose';
import { Order, SettingsType } from '../../imports.js';

const schema = new Schema<any>(
	{
		invoice: {
			type: String,
			trim: true,
			required: true,
		},

		deliveryResponse: {
			type: Schema.Types.Mixed,
			default: {},
		},

		deliveryInvoice: {
			type: String,
			trim: true,
		},

		consignmentId: {
			type: String,
			trim: true,
		},

		status: {
			type: String,
			default: 'pending',
		},
		order: {
			type: Schema.Types.ObjectId,
			ref: 'Order',
			required: true,
		},

		trackingId: {
			type: String,
			trim: true,
		},
		trackingUrl: {
			type: String,
			trim: true,
		},

		deliveryCompany: {
			type: String,
			trim: true,
		},

		estimatedDeliveryData: {
			type: Date,
		},

		deliveryDate: {
			type: Date,
		},

		receiveAmount: {
			type: Number,
			default: 0,
		},

		codReceived: {
			type: Number,
			default: 0,
		},

		deliveryCharge: {
			type: Number,
			default: 0,
		},

		trackingMessage: {
			type: String,
			trim: true,
		},

		tags: [String],
		note: {
			type: String,
			trim: true,
		},
	},

	{
		timestamps: true,
	}
);

schema.post<any>('save', async function (next) {
	try {
		let order: any = await Order.findById(this.order);
		if (!order) {
			return;
		}
		// Increment the sequence value
		order.delivery = this._id;
		if (this.status == 'completed') {
			order.status = 'delivered';
			order.isDelivered = true;
		}
		await order.save();
	} catch (error: any) {
		console.error('Error updating order with delivery ID:', error);
	}
});

export const deliverySettings: SettingsType<any> = {
	invoice: {
		edit: true,
		search: true,
		title: 'Invoice',
		type: 'string',
		// required: true,
		trim: true,
	},
	deliveryInvoice: {
		search: true,
		title: 'Delivery Invoice',
		type: 'string',
		trim: true,
	},
	consignmentId: {
		sort: true,
		search: true,
		title: 'Consignment ID',
		type: 'string',
		trim: true,
	},
	codReceived: {
		type: 'number',
		title: 'COD Received',
	},
	deliveryCharge: {
		type: 'number',
		title: 'Delivery Charge',
	},
	status: {
		type: 'string',
		title: 'Delivery Status',
		edit: true,
		sort: true,
		filter: {
			name: 'Status',
			field: 'status_in',
			type: 'multi-select',
			label: 'Delivery Status',
			title: 'Sort by delivery status',
			category: 'distinct',
			key: 'status',
		},
	},
	deliveryResponse: {
		title: 'Delivery Response',
		type: 'object',
		edit: true,
	},
	order: {
		type: 'string',
		title: 'Order',
		populate: {
			path: 'order',
			select: 'invoice',
		},
	},
	trackingId: {
		title: 'Tracking ID',
		type: 'string',
	},
	trackingMessage: {
		title: 'Tracking Message',
		type: 'string',
	},
	deliveryCompany: {
		title: 'Delivery Company',
		type: 'string',
		sort: true,
		filter: {
			name: 'deliveryCompany',
			field: 'deliveryCompany',
			type: 'multi-select',
			label: 'Delivery Company',
			title: 'Sort by delivery',
			key: 'deliveryCompany',
			category: 'distinct',
		},
	},
	trackingUrl: {
		title: 'Tracking URL',
		type: 'string',
	},
	estimatedDeliveryDate: {
		title: 'Estimated Delivery Date',
		type: 'date',
		edit: true,
	},
	deliveryDate: {
		title: 'Delivery Date',
		type: 'date',
		edit: true,
	},
	receiveAmount: {
		edit: true,
		type: 'number',
		title: 'COD Amount',
	},
	note: {
		edit: true,
		type: 'string',
		title: 'Note',
	},

	createdAt: {
		sort: true,
		type: 'string',
		title: 'Date',
	},
};

const Delivery = mongoose.model<any>('Delivery', schema);

export default Delivery;

// BEFORE ORDER STATUS WAS
// status: {
// 	type: String,
// 	enum: [
// 		'pending',
// 		'completed',
// 		'failed',
// 		'refunded',
// 		'cancelled',
// 		'in-transit',
// 		'out-for-delivery',
// 		'delayed',
// 		'returned',
// 		'awaiting_pickup',
// 		'partially-delivered',
// 	],
// 	default: 'pending',
// },
