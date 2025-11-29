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

	isActive: {
		title: 'Is Active',
		type: 'boolean',
		sort: true,
		search: false,
		edit: true,
	},
	colorCode: {
		title: 'Color Code',
		type: 'string',
		sort: true,
		search: true,
		edit: true,
		trim: true,
		schema: {
			sort: true,
			default: true,
		},
	},

	showInFilters: {
		title: 'Show in Filters',
		type: 'boolean',
		sort: true,
		search: false,
		edit: true,
		filter: {
			name: 'showInFilters',
			type: 'boolean',
			label: 'Show in Filters',
			title: 'Filter by Show in Filters',
		},
		schema: {
			sort: false,
			default: true,
		},
	},
};

export default settings;
