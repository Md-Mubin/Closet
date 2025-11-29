const data: any = [
	{
		startOfSection: true,
		sectionTitle: 'About Image Style',
		name: 'aboutTwo.image',
		label: 'About Image',
		type: 'image',
		isRequired: true,
	},
	{
		name: 'aboutTwo.imageCss.width.md',
		label: 'About Image Width (Desktop)',
		type: 'text',
		span: 1,
	},
	{
		name: 'aboutTwo.imageCss.width.base',
		label: 'About Image Width (Mobile)',
		type: 'text',
		span: 1,
	},
	{
		name: 'aboutTwo.imageCss.height.md',
		label: 'About Image Height (Desktop)',
		type: 'text',
		span: 1,
	},
	{
		name: 'aboutTwo.imageCss.height.base',
		label: 'About Image Height (Mobile)',
		type: 'text',
		span: 1,
	},
	{
		name: 'aboutTwo.bg',
		label: 'Background Color',
		type: 'color',
		// span: 1,
	},
	{
		name: 'aboutTwo.py.md',
		label: 'Vertical Padding (Desktop)',
		type: 'number',
		span: 1,
	},
	{
		name: 'aboutTwo.py.base',
		label: 'Vertical Padding (Mobile)',
		type: 'number',
		span: 1,
	},
	{
		name: 'aboutTwo.px.md',
		label: 'Horizontal Padding (Desktop)',
		type: 'number',
		span: 1,
	},
	{
		name: 'aboutTwo.px.base',
		label: 'Horizontal Padding (Mobile)',
		type: 'number',
		span: 1,
	},
	{
		name: 'aboutTwo.pb.md',
		label: 'Bottom Padding (Desktop)',
		type: 'number',
		span: 1,
	},
	{
		name: 'aboutTwo.pb.base',
		label: 'Bottom Padding (Mobile)',
		type: 'number',
		span: 1,
	},
	{
		name: 'aboutTwo.hide',
		label: 'Hide Banner',
		type: 'select',
		options: [
			{ label: 'Show', value: false },
			{ label: 'Hide', value: true },
		],
	},
];

export default data;
