import { SettingsType } from '../../imports.js';

const settings: SettingsType<any> = {
	name: {
		title: 'Name',
		type: 'string',
		sort: false,
		search: true,
		edit: true,
		required: true,
		trim: true,
		schema: {
			sort: true,
			default: true,
		},
	},
	section: {
		title: 'Section',
		type: 'string',
		sort: false,
		search: true,
		edit: true,
		trim: true,
		schema: {
			sort: true,
			default: false,
			helperText: 'Optional. Used to group contents in the frontend.',
		},
	},
	image: {
		title: 'Image',
		type: 'string',
		sort: false,
		search: true,
		edit: true,
		trim: true,
		schema: {
			type: 'image',
			sort: false,
			default: false,
		},
	},
	isVisible: {
		title: 'Is visible',
		type: 'boolean',
		sort: true,
		search: false,
		edit: true,
		filter: {
			name: 'isVisible',
			type: 'boolean',
			label: 'Is visible',
			title: 'Filter by Is visible',
		},
		schema: {
			helperText: 'Whether to show this content in the frontend.',
			sort: true,
			default: true,
		},
	},
	slug: {
		title: 'Slug',
		type: 'string',
		search: true,
		edit: false,
		unique: true,
		trim: true,
		schema: {
			type: 'slug',
			sort: true,
			default: true,
		},
	},
	gallery: {
		title: 'Gallery',
		type: 'array',
		edit: true,
		schema: {
			type: 'image-array',
			sort: false,
			default: false,
		},
	},
	description: {
		title: 'Description',
		type: 'string',
		sort: false,
		search: true,
		edit: true,
		trim: true,
		schema: {
			type: 'editor',
			sort: false,
			default: false,
		},
	},
	refImage: {
		title: 'Ref image',
		type: 'string',
		sort: false,
		search: true,
		edit: true,
		trim: true,
		schema: {
			type: 'image',
			helperText:
				'Reference image for internal use showing the section on the website.',
			sort: false,
			default: false,
		},
	},
	content: {
		title: 'Content',
		type: 'string',
		sort: false,
		search: true,
		edit: true,
		schema: {
			type: 'textarea',
			sort: false,
			default: false,
		},
	},
	subContent: {
		title: 'Sub Content',
		type: 'string',
		sort: false,
		search: true,
		edit: true,
		schema: {
			type: 'textarea',
			sort: false,
			default: false,
		},
	},
	url: {
		title: 'Url',
		type: 'string',
		sort: false,
		search: true,
		edit: true,
		trim: true,
		schema: {
			sort: false,
			default: false,
		},
	},
	btnText: {
		title: 'Button text',
		type: 'string',
		sort: false,
		search: true,
		edit: true,
		trim: true,
		schema: {
			sort: false,
			default: false,
		},
	},
	richContent: {
		title: 'Rich content',
		type: 'string',
		sort: false,
		search: true,
		edit: true,
		schema: {
			type: 'editor',
			sort: false,
			default: false,
		},
	},
	list: {
		title: 'List',
		type: 'array',
		sort: false,
		search: false,
		edit: true,
		schema: {
			type: 'array-string',
			sort: false,
			default: false,
		},
	},
	card: {
		title: 'Cards',
		type: 'array',
		sort: false,
		search: false,
		edit: true,
		schema: {
			type: 'custom-section-array',
			sort: false,
			hasImage: true,
			sectionTitle: 'Card Items',
			sectionSubTitle: 'Add cards with image, title and description',
			default: false,
		},
	},
	category: {
		title: 'Category',
		type: 'string',
		sort: true,
		search: true,
		required: true,
		edit: true,
		filter: {
			name: 'category',
			field: 'category_in',
			type: 'multi-select',
			label: 'Category',
			title: 'Filter by Category',
			options: [
				{
					label: 'Content',
					value: 'content',
				},
				{
					label: 'Rich Content',
					value: 'rich-content',
				},
				{
					label: 'List',
					value: 'list',
				},
				{
					label: 'Card',
					value: 'card',
				},
				{
					label: 'Image',
					value: 'image',
				},
				{
					label: 'Gallery',
					value: 'gallery',
				},
				{
					label: 'List Of Links',
					value: 'list-of-links',
				},
				{
					label: 'Video',
					value: 'video',
				},
				{
					label: 'Section',
					value: 'section',
				},
				{
					label: 'Other',
					value: 'other',
				},
			],
		},
		schema: {
			sort: true,
			default: true,
			type: 'select',
			options: [
				{
					label: 'Content',
					value: 'content',
				},
				{
					label: 'Rich Content',
					value: 'rich-content',
				},
				{
					label: 'List',
					value: 'list',
				},
				{
					label: 'Image',
					value: 'image',
				},
				{
					label: 'Gallery',
					value: 'gallery',
				},
				{
					label: 'List Of Links',
					value: 'list-of-links',
				},
				{
					label: 'Video',
					value: 'video',
				},
				{
					label: 'Section',
					value: 'section',
				},
				{
					label: 'Other',
					value: 'other',
				},
			],
		},
	},
	status: {
		title: 'Status',
		type: 'string',
		sort: true,
		search: true,
		edit: true,
		required: true,
		filter: {
			name: 'status',
			field: 'status_in',
			type: 'multi-select',
			label: 'Status',
			title: 'Filter by Status',
			options: [
				{
					label: 'Published',
					value: 'published',
				},
				{
					label: 'Draft',
					value: 'draft',
				},
				{
					label: 'Archived',
					value: 'archived',
				},
			],
		},
		schema: {
			type: 'select',
			options: [
				{
					label: 'Published',
					value: 'published',
				},
				{
					label: 'Draft',
					value: 'draft',
				},
				{
					label: 'Archived',
					value: 'archived',
				},
			],
		},
	},
	pageName: {
		title: 'Page',
		type: 'string',
		sort: true,
		search: true,
		edit: true,
		filter: {
			name: 'pageName',
			field: 'pageName_in',
			type: 'multi-select',
			label: 'Page',
			title: 'Filter by Page',
			options: [
				{
					label: 'Default',
					value: 'default',
				},
				{
					label: 'Home',
					value: 'home',
				},
				{
					label: 'Other',
					value: 'other',
				},
			],
		},
		schema: {
			sort: true,
			default: true,
			type: 'select',
			options: [
				{
					label: 'Default',
					value: 'default',
				},
				{
					label: 'Home',
					value: 'home',
				},
				{
					label: 'About',
					value: 'about',
				},
				{
					label: 'Team',
					value: 'team',
				},
				{
					label: 'Projects',
					value: 'projects',
				},
				{
					label: 'Machinery',
					value: 'machinery',
				},
				{
					label: 'Certificates',
					value: 'certificates',
				},
				{
					label: 'Hse',
					value: 'hse',
				},
				{
					label: 'Media',
					value: 'media',
				},
				{
					label: 'Partners',
					value: 'partners',
				},
				{
					label: 'Contact',
					value: 'contact',
				},
				{
					label: 'Privacy Policy',
					value: 'privacy-policy',
				},
				{
					label: 'Other',
					value: 'other',
				},
			],
		},
	},
	isActive: {
		title: 'Is active',
		type: 'boolean',
		sort: true,
		search: false,
		edit: true,
		filter: {
			name: 'isActive',
			type: 'boolean',
			label: 'Is active',
			title: 'Filter by Is active',
		},
		schema: {
			sort: false,
			default: true,
		},
	},
	priority: {
		title: 'Priority',
		type: 'number',
		sort: false,
		search: false,
		edit: true,
		schema: {
			sort: false,
			default: true,
		},
	},
	note: {
		title: 'Note',
		type: 'string',
		sort: false,
		search: true,
		edit: true,
		schema: {
			type: 'editor',
			sort: false,
			default: false,
		},
	},
	// links: {
	// 	title: 'Links',
	// 	type: 'array-string',
	// 	sort: false,
	// 	search: false,
	// 	edit: true,
	// 	populate: {
	// 		path: 'links',
	// 		select: 'name url title icon type',
	// 	},
	// 	schema: {
	// 		type: 'data-tag',
	// 		model: 'links',
	// 		modelAddOn: 'url',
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
		schema: {
			type: 'date',
			tableType: 'date-only',
		},
	},
};

export default settings;
