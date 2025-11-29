import { createBrandModel } from '../brand/brand.model';
import productUnitOptions from '../util/productUnitOptions';

const schema = {
	image: {
		label: 'Thumbnail',
		type: 'image',
	},
	name: {
		isRequired: true,
		type: 'text',
		label: 'Name',
		inputLabel: 'Product Name',
		sort: true,
		tableType: 'image-text',
		imageKey: 'image',
		default: true,
		displayInTable: true,
	},
	category: {
		label: 'Category',
		isRequired: true,
		type: 'data-menu',
		model: 'categories',
		displayInTable: true,
		tableType: 'text',
		tableKey: 'category.name',
	},
	incomingStock: {
		label: 'Incoming Stock',
		type: 'number',
		displayInTable: true,
		default: true,
	},
	receivedStock: {
		label: 'Received Stock',
		type: 'number',
		displayInTable: true,
		default: true,
	},
	stockInHand: {
		label: 'Stock In Hand',
		type: 'number',
		displayInTable: true,
		default: true,
	},

	brand: {
		label: 'Brand',
		type: 'data-menu',
		model: 'brands',
		displayInTable: true,
		tableType: 'text',
		tableKey: 'brand.name',
		dataModel: createBrandModel,
	},
	cost: {
		label: 'Cost Price',
		required: true,
		displayInTable: true,
		default: true,
		type: 'number',
		sort: true,
	},
	price: {
		label: 'Price',
		required: true,
		displayInTable: true,
		default: true,
		type: 'number',
		sort: true,
	},
	vat: {
		label: 'Vat in %',
		type: 'number',
		displayInTable: true,
	},

	shortDescription: {
		label: 'Short Description',
		type: 'textarea',
	},
	description: {
		label: 'Description',
		type: 'textarea',
	},
	unitValue: {
		type: 'number',
		label: 'Unit',
	},
	unit: {
		label: 'Product Unit',
		placeholder: 'e.g. pc, kg, g, l, ml',
		type: 'select',
		options: productUnitOptions,
	},
	sku: {
		label: 'SKU (Stock Keeping Unit)',
		tableLabel: 'SKU',
		type: 'text',
		displayInTable: true,
	},
	slug: {
		label: 'Slug',
		type: 'slug',
		tableType: 'text',
		displayInTable: true,
		sort: true,
		readOnlyOnUpdate: false,
		helperText:
			'This text will be used as part of the URL for this category. Leave it empty to auto-generate.',
	},
	isActive: {
		label: 'Is Active',
		type: 'checkbox',
		displayInTable: true,
		colorScheme: (isActive: boolean) => (isActive ? 'green' : 'red'),
	},

	images: {
		label: 'Images',
		type: 'image-array',
	},

	collection: {
		label: 'Add to collections',
		type: 'data-tag',
		model: 'collections',
	},

	isFeatured: {
		label: 'Is Featured',
		type: 'checkbox',
		displayInTable: true,
		colorScheme: (isActive: boolean) => (isActive ? 'green' : 'red'),
	},
	isDiscount: {
		sort: true,
		label: 'Is Discount',
		type: 'checkbox',
		displayIntable: true,
		colorScheme: (isActive: boolean) => (isActive ? 'green' : 'red'),
	},
	discountType: {
		sort: true,
		label: 'Discount Type',
		type: 'select',
		displayIntable: true,
		options: [
			{ label: 'Percentage', value: 'percentage' },
			{ label: 'Flat', value: 'flat' },
		],
		renderCondition: (data: any) => data.isDiscount,
	},
	discount: {
		sort: true,
		label: 'Discount',
		isRequired: false,
		type: 'number',

		displayInTable: true,
		renderCondition: (data: any) => data.isDiscount,
	},

	barcode: {
		type: 'text',
		label: 'Barcode (ISBN, UPC, GTIN, etc.)',
		displayInTable: true,
		sort: true,
	},

	allowStock: {
		type: 'checkbox',
		label: 'Allow Stock',
		sort: true,
		displayInTable: true,
		colorScheme: (isActive: boolean) => (isActive ? 'green' : 'red'),
	},

	stock: {
		type: 'number',
		label: 'Stock',
		displayInTable: true,
		sort: true,
		// renderCondition: (data: any) => data.allowStock,
	},

	lowStockAlert: {
		type: 'number',
		label: 'Low Stock Alert',
		displayInTable: true,
		sort: true,
		// renderCondition: (data: any) => data.allowStock,
	},

	tags: {
		label: 'tags',
		isRequired: false,
		type: 'tag',
	},
	status: {
		label: 'Status',
		isRequired: true,
		displayInTable: true,
		colorScheme: (data: any) => {
			if (data === 'published') return 'green';
			if (data === 'draft') return 'orange';
			if (data === 'archived') return 'red';
		},
		type: 'select',
		options: [
			{ label: 'Draft', value: 'draft' },
			{ label: 'Published', value: 'published' },
			{ label: 'Archived', value: 'archived' },
		],
	},

	customAttributes: {
		label: 'Add Custom Attributes',
		isRequired: false,
		type: 'custom-attribute',
	},
	customSections: {
		label: 'Custom Sections',
		type: 'custom-section-array',
		isRequired: false,
		// dataModel: [
		// 	{ name: 'title', label: 'Title', type: 'text' },
		// 	{ name: 'description', label: 'Description', type: 'textarea' },
		// 	// { name: 'image', label: 'Image', type: 'image' },
		// ],
	},

	faq: {
		label: 'Frequently Asked Questions',
		type: 'custom-section-array',
		isRequired: false,
	},
	'meta.title': {
		label: 'Meta Title',
		type: 'text',
	},
	'meta.description': {
		label: 'Meta Description',
		type: 'textarea',
	},
	createdAt: {
		label: 'Created At',
		type: 'date',
		showInTable: true,
		sort: true,
	},
};

export default schema;
