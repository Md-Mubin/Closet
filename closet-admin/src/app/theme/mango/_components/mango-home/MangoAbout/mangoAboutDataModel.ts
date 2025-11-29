const data: any = [
	{
		startOfSection: true,
		sectionTitle: 'About Image Style',
		name: 'about.image',
		label: 'About Image',
		type: 'image',
		isRequired: true,
	},
	{
		name: 'about.imageCss.width.md',
		label: 'About Image Width (Desktop)',
		type: 'text',
		span: 1,
	},
	{
		name: 'about.imageCss.width.base',
		label: 'About Image Width (Mobile)',
		type: 'text',
		span: 1,
	},
	{
		name: 'about.imageCss.height.md',
		label: 'About Image Height (Desktop)',
		type: 'text',
		span: 1,
	},
	{
		name: 'about.imageCss.height.base',
		label: 'About Image Height (Mobile)',
		type: 'text',
		span: 1,
	},
	{
		name: 'about.bg',
		label: 'Background Color',
		type: 'color',
		// span: 1,
	},
	{
		name: 'about.py.md',
		label: 'Vertical Padding (Desktop)',
		type: 'number',
		span: 1,
	},
	{
		name: 'about.py.base',
		label: 'Vertical Padding (Mobile)',
		type: 'number',
		span: 1,
	},
	{
		name: 'about.px.md',
		label: 'Horizontal Padding (Desktop)',
		type: 'number',
		span: 1,
	},
	{
		name: 'about.px.base',
		label: 'Horizontal Padding (Mobile)',
		type: 'number',
		span: 1,
	},
	{
		name: 'about.pb.md',
		label: 'Bottom Padding (Desktop)',
		type: 'number',
		span: 1,
	},
	{
		name: 'about.pb.base',
		label: 'Bottom Padding (Mobile)',
		type: 'number',
		span: 1,
	},
	{
		name: 'about.hide',
		label: 'Hide Banner',
		type: 'select',
		options: [
			{ label: 'Show', value: false },
			{ label: 'Hide', value: true },
		],
	},
];

export default data;