//

import { filters, Location } from '../../imports.js';
import SettingType from '../../lib/types/settings.types.js';

//import Category from './category.model.js';

type Settings = {
	[key: string]: SettingType;
};

const settings: Settings = {
	invoice: {
		edit: true,
		search: true,
		title: 'Invoice',
		type: 'string',
		required: true,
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

export default settings;
