const settings: any = {
	// name
	// image
	// priority
	name: {
		type: 'string',
		title: 'Name',
		edit: true,
		required: true,
		schema: {
			type: 'string',
			default: true,
			displayInTable: true,
		},
	},
	title: {
		type: 'string',
		title: 'Title',
		required: true,
		edit: true,
		schema: {
			type: 'textarea',
			default: true,
			displayInTable: true,
		},
	},
	subTitle: {
		type: 'string',
		title: 'Sub Title',
		required: true,
		edit: true,
		schema: {
			type: 'textarea',
			default: true,
			displayInTable: true,
		},
	},
	description: {
		type: 'string',
		title: 'Description',
		required: true,
		edit: true,
		schema: {
			type: 'textarea',
			default: true,
			displayInTable: true,
		},
	},
	btnText: {
		type: 'string',
		title: 'Button Text',
		required: true,
		edit: true,
		schema: {
			type: 'string',
			default: true,
			displayInTable: true,
		},
	},
	href: {
		type: 'string',
		title: 'Link',
		required: true,
		edit: true,
		schema: {
			type: 'string',
			default: true,
			displayInTable: true,
		},
	},
	image: {
		type: 'uri',
		title: 'Image',
		required: true,
		edit: true,
		schema: {
			type: 'image',
			default: true,
			displayInTable: true,
		},
	},

	priority: {
		type: 'number',
		title: 'Priority',
		required: true,
		edit: true,
		sort: true,
		schema: {
			type: 'number',
			sort: true,
			default: false,
			displayInTable: true,
		},
	},

	isActive: {
		edit: true,
		type: 'boolean',
		title: 'Active Status',
		sort: true,

		filter: {
			name: 'isActive',
			type: 'boolean',
			label: 'Active',
			title: 'Sort by active status',
		},
	},
	createdAt: {
		type: 'string',
		title: 'Created At',
		sort: true,
		filter: {
			name: 'Created At',
			field: 'createdAt',
			type: 'date',
			label: 'Created At',
			title: 'Sort by created at',
		},
	},
};

export default settings;
