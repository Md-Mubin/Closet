import { generateTextModel } from "@/components/library";

const data: any = [
	{
		startOfSection: true,
		sectionTitle: 'Bottom Footer Section',
		name: 'bottomFooter.subTitle',
		label: 'Title',
		type: 'text',
		span: 1,
	},
	{
		name: 'bottomFooter.bg',
		label: 'Background Color',
		type: 'color',
		span: 1,
	},
	{
		name: 'bottomFooter.py.md',
		label: 'Vertical Padding (Desktop)',
		type: 'number',
		span: 1,
	},
	{
		name: 'bottomFooter.py.base',
		label: 'Vertical Padding (Mobile)',
		type: 'number',
		span: 1,
	},
	{
		name: 'bottomFooter.px.md',
		label: 'Horizontal Padding (Desktop)',
		type: 'number',
		span: 1,
	},
	{
		name: 'bottomFooter.px.base',
		label: 'Horizontal Padding (Mobile)',
		type: 'number',
		span: 1,
	},
	...generateTextModel('bottomFooter.titleCss', 'Title Style'),
	// ...generateTextModel('bottomFooter.subTitleCss', 'Sub Title Style'),
];

export default data;