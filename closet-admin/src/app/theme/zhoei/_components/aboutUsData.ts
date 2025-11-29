import { linkRenderOptions } from '@/components/library';
import { pageOptions } from './models';

const data = [
	{
		name: 'about.image',
		label: 'Image',
		isRequired: false,
		type: 'image',
	},
	{
		name: 'about.title',
		label: 'Title',
		isRequired: true,
		type: 'text',
	},
	{
		name: 'about.subTitle',
		label: 'Sub Title',
		isRequired: true,
		type: 'textarea',
	},
	{
		name: 'about.btnText',
		label: 'Button Text',
		isRequired: true,
		type: 'text',
		endOfSection: true,
	},
	...linkRenderOptions({ key: 'about', pages: pageOptions }),
];

export default data;
