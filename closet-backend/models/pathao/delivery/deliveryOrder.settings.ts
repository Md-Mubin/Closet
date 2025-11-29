const settings: any = {
	store_id: {
		title: 'Store id',
		type: 'string',
		required: true,
		schema: {
			displayInTable: true,
		},
	},
	merchant_order_id: {
		title: 'Merchant Order Id',
		type: 'string',
		schema: {
			displayInTable: true,
		},
	},
	recipient_name: {
		title: 'Recipient Name',
		type: 'string',
		edit: true,
		required: true,
		schema: {
			displayInTable: true,
		},
	},
	recipient_phone: {
		title: 'Recipient Phone',
		type: 'string',
		edit: true,
		required: true,
		schema: {
			displayInTable: true,
		},
	},
	recipient_address: {
		title: 'Recipient Address',
		type: 'textarea',
		edit: true,
		required: true,
		schema: {
			displayInTable: true,
		},
	},
	recipient_city: {
		title: 'Recipient City',
		type: 'string',
		edit: true,
		required: true,
		schema: {
			displayInTable: true,
		},
	},
	recipient_zone: {
		title: 'Recipient Zone',
		type: 'string',
		edit: true,
		required: true,
		schema: {
			displayInTable: true,
		},
	},
	recipient_area: {
		title: 'Recipient Area',
		type: 'string',
		edit: true,
		schema: {
			displayInTable: true,
		},
	},
	delivery_type: {
		title: 'Delivery Type',
		type: 'string',
		edit: true,
		required: true,
		schema: {
			displayInTable: true,
		},
	},
	item_type: {
		title: 'Item Type',
		type: 'string',
		edit: true,
		required: true,
		schema: {
			displayInTable: true,
		},
	},
	item_quantity: {
		title: 'Item Quantity',
		type: 'number',
		edit: true,
		required: true,
		schema: {
			displayInTable: true,
		},
	},
	item_weight: {
		title: 'Item_weight',
		type: 'number',
		edit: true,
		required: true,
		schema: {
			displayInTable: true,
		},
	},
	item_description: {
		title: 'Item Description',
		type: 'string',
		edit: true,
		schema: {
			type: 'textarea',
			displayInTable: true,
		},
	},
	amount_to_collect: {
		title: 'Amount to Collect',
		type: 'number',
		edit: true,
		required: true,
		schema: {
			displayInTable: true,
		},
	},
	courier: {
		title: 'Courier',
		type: 'string',
		edit: true,
		schema: {
			displayInTable: true,
		},
	},
	// pathao_response: {
	// 	title: 'Pathao_response',
	// 	type: 'string',
	// 	sort: true,
	// 	search: false,
	// 	edit: true,
	// 	populate: {
	// 		path: 'pathao_response',
	// 		select: 'name',
	// 	},
	// 	filter: {
	// 		name: 'pathao_response',
	// 		field: 'pathao_response_in',
	// 		type: 'multi-select',
	// 		category: 'model',
	// 		model: 'pathao_response',
	// 		key: 'name',
	// 		label: 'Pathao_response',
	// 		title: 'Filter by Pathao_response',
	// 	},
	// 	schema: {
	// 		type: 'data-menu',
	// 		tableType: 'string',
	// 		tableKey: 'pathao_response.name',
	// 		model: 'pathao_responses',
	// 	},
	// },
	createdAt: {
		title: 'Created at',
		type: 'date',
		sort: true,
		search: false,
		edit: true,
		filter: {
			name: 'createdAt',
			type: 'date',
			label: 'Created at',
			title: 'Filter by Created at',
		},
	},
};
