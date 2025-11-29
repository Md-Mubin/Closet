import { FormLayout } from '@/components/library';

export const formFields: FormLayout = [
	{
		sectionTitle: 'Banner Details',
		fields: [
			'image',
			'name',
			'title',
			'subTitle',
			'description',
			['btnText', 'href'],
			['isActive', 'priority'],
		],
	},
];

export const tableFields = [
	'name',
	'priority',
	'isActive',
	'title',
	'createdAt',
];
export const fields = [
	'name',
	'image',
	'title',
	'subTitle',
	'description',
	'btnText',
	'href',
	'isActive',
	'priority',
	'createdAt',
];
