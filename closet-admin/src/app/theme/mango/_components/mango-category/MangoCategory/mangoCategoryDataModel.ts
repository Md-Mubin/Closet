import { generateTextModel } from '@/components/library';

const data: any = [
	{
		startOfSection: true,
		sectionTitle: 'Container Style',
		name: 'category.bg',
		label: 'Background Color',
		type: 'color',
	},
	...generateTextModel('category.catTitleCss', 'Category Title Style'),
	...generateTextModel('category.titleCss', 'Product Title Style'),
	...generateTextModel('category.priceTitleCss', 'Price Title Style'),
];

export default data;
