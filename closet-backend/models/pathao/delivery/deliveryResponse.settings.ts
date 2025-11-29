const settings: any = {
	message: {
		type: 'string',
		title: 'Message',
		schema: {
			displayInTable: true,
			default: true,
		},
	},
	type: {
		type: 'string',
		title: 'Order Type',
		schema: {
			displayInTable: true,
			default: true,
		},
	},
	consignment_id: {
		type: 'string',
		title: 'Consignment Id',
		schema: {
			displayInTable: true,
			default: true,
		},
	},
	merchant_order_id: {
		type: 'string',
		title: 'Merchant Order Id',
		schema: {
			displayInTable: true,
			default: true,
		},
	},
	order_status: {
		type: 'string',
		title: 'Order Status',
		schema: {
			displayInTable: true,
			default: true,
		},
	},
	delivery_fee: {
		type: 'string',
		title: 'Delivery Fee',
		schema: {
			displayInTable: true,
			default: true,
		},
	},
	cancellation_reason: {
		type: 'string',
		title: 'Cancellation Reason',
		schema: {
			displayInTable: true,
			default: true,
		},
	},
	createdAt: {
		title: 'CreatedAt',
		type: 'date',
		edit: true,
		schema: {
			displayIntable: true,
			default: true,
		},
		filter: {
			name: 'createdAt',
			field: 'createdAt',
			type: 'date',
			label: 'createdAt',
			title: 'Sort by createdAt',
		},
	},
};

export default settings;
// edit: true,
// 		title: 'Details',
// 		type: 'string',
// 		required: true,
// 		schema: {
// 			type: 'textarea',
// 			displayInTable: false,
// 		},
