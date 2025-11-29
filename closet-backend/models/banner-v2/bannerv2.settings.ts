import { sort } from '../../middleware';

const settings: any = {
	// name
	// image
	// priority
	name: {
		type: 'string',
		title: 'Name',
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
		edit: true,
		sort: true,
		schema: {
			type: 'number',
			sort: true,
			default: false,
			displayInTable: true,
		},
	},
	link: {
		type: 'string',
		title: 'Link',
		edit: true,
		schema: {
			type: 'string',
			default: true,
			displayInTable: true,
		},
	},
	category: {
		type: 'string',
		title: 'Banner Category',
		edit: true,
		sort: true,
		filter: {
			name: 'Banner Category',
			field: 'category_in',
			type: 'multi-select',
			label: 'Banner Category',
			title: 'Sort by category',
			options: [
				{ label: 'Hero', value: 'hero' },
				{ label: 'Body', value: 'body' },
			],
		},
		schema: {
			type: 'select',
			options: [
				{ label: 'Hero', value: 'hero' },
				{ label: 'Body', value: 'body' },
			],
			default: true,
			displayInTable: true,
		},
	},
	section: {
		type: 'string',
		title: 'Section',
		edit: true,
		sort: true,
		filter: {
			name: 'Section',
			field: 'section_in',
			type: 'multi-select',
			label: 'Section',
			title: 'Sort by section',
			options: [
				{ label: 'SectionOne', value: 'sectionOne' },
				{ label: 'SectionTwo', value: 'sectionTwo' },
			],
		},
		schema: {
			type: 'select',
			options: [
				{ label: 'SectionOne', value: 'sectionOne' },
				{ label: 'SectionTwo', value: 'sectionTwo' },
			],
			default: true,
			displayInTable: true,
		},
	},
	show: {
		type: 'string',
		title: 'Show/Hide Image',
		edit: true,
		sort: true,
		// filter: {
		// 	name: 'Section',
		// 	field: 'section_in',
		// 	type: 'multi-select',
		// 	label: 'Section',
		// 	title: 'Sort by section',
		// 	options: [
		// 		{ label: 'SectionOne', value: 'sectionOne' },
		// 		{ label: 'SectionTwo', value: 'sectionTwo' },
		// 	],
		// },
		schema: {
			type: 'select',
			options: [
				{ label: 'Show', value: 'true' },
				{ label: 'Hide', value: 'false' },
			],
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
