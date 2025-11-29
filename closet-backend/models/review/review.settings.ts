const settings: any = {
	title: {
		type: 'string',
		sort: true,
		required: true,
		title: 'Title',
		edit: true,
		schema: {
			displayInTable: true,
			default: true,
		},
	},
	images: {
		type: 'array-string',
		title: 'Images',
		edit: true,
		schema: {
			type: 'image-array',
		},
	},
	name: {
		type: 'string',
		sort: true,
		title: 'Name',
		edit: true,
		schema: {
			displayInTable: true,
			default: true,
			sort: true,
		},
	},
	phone: {
		type: 'string',
		sort: true,
		title: 'Phone',
		edit: true,
		schema: {
			displayInTable: true,
			default: true,
			sort: true,
		},
	},
	description: {
		type: 'string',
		sort: true,

		title: 'Description',
		edit: true,
	},
	rating: {
		type: 'number',
		required: true,
		title: 'Rating',
		edit: true,
		sort: true,
		schema: {
			displayInTable: true,
			default: true,
			sort: true,
		},
	},

	status: {
		type: 'string',
		edit: true,
		sort: true,
		title: 'Status',
		filter: {
			name: 'status',
			field: 'status_in',
			type: 'multi-select',
			label: 'status',
			title: 'Sort By Status',
			options: [
				{
					value: 'published',
					label: 'Published',
				},
				{
					value: 'hidden',
					label: 'hidden',
				},
				{
					value: 'flagged',
					label: 'Flagged',
				},
				{
					value: 'irrelevant',
					label: 'Irrelevant',
				},
			],
		},
		schema: {
			type: 'select',
			displayInTable: true,
			default: true,
			options: [
				{
					value: 'published',
					label: 'Published',
				},
				{
					value: 'hidden',
					label: 'Hidden',
				},
				{
					value: 'flagged',
					label: 'Flagged',
				},
				{
					value: 'irrelevant',
					label: 'Irrelevant',
				},
			],
		},
	},
	customer: {
		type: 'string',
		edit: true,
		sort: true,
		title: 'Customer',
	},
	createdAt: {
		type: 'date',
		sort: true,
		title: 'Created At',
		filter: {
			name: 'createdAt',
			field: 'createdAt',
			type: 'date-range',
			label: 'Created At',
			title: 'Filter by Created At',
		},
		schema: {
			displayInTable: true,
			default: true,
			sort: true,
			tableType: 'date-only',
		},
	},

	product: {
		type: 'string',
		sort: true,
		edit: true,
		title: 'Product',
		populate: {
			path: 'product',
			select: 'name slug sku',
		},
		schema: {
			tableKey: 'product.name',
			displayInTable: true,
			default: true,
		},
	},
};

export default settings;
