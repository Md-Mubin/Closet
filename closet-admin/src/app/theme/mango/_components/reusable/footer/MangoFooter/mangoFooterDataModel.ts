import { generateTextModel } from "@/components/library";

const data: any = [
	{
		startOfSection: true,
		sectionTitle: 'Footer Content Style',
		name: 'footer.bg',
		label: 'Footer Background Color',
		type: 'color',
		span: 1,
	},
	{
		name: 'footer.gap',
		label: 'Footer Items Gap',
		type: 'number',
		span: 1,
	},
	{
		name: 'footer.py.md',
		label: 'Footer Vertical Padding (Desktop)',
		type: 'number',
		span: 1,
	},
	{
		name: 'footer.py.base',
		label: 'Footer Vertical Padding (Mobile)',
		type: 'number',
		span: 1,
	},
	{
		name: 'footer.px.md',
		label: 'Footer Horizontal Padding (Desktop)',
		type: 'number',
		span: 1,
	},
	{
		name: 'footer.px.base',
		label: 'Footer Horizontal Padding (Mobile)',
		type: 'number',
		span: 1,
	},
	...generateTextModel('footer.titleCss', 'Footer Title Style'),
];

export default data;
