const settings: any = {
	// name
	// image
	// priority
	page: {
		type: 'string',
		title: 'Page',
		edit: true,
		required: true,
		schema: {
			type: 'string',
			default: true,
			displayInTable: true,
		},
	},
	slug: {
		type: 'string',
		title: 'Slug',
		edit: true,
		required: true,
		schema: {
			type: 'slug',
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
	tags: {
		type: 'array-string',
		title: 'Tags',
		edit: true,
		schema: {
			type: 'tag',
			default: true,
			displayInTable: true,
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
