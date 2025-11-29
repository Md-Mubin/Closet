const data: any = [
	{
		startOfSection: true,
		sectionTitle: 'Category Image Style',
		name: 'cat.cat1.image',
		label: 'Category Image (Image Size Must Be Less Than 5MB)',
		type: 'image',
		isRequired: true,
	},
	{
		name: 'cat.cat1.imageCss.width.md',
		label: 'Category Image Width (Desktop)',
		type: 'text',
		span: 1,
	},
	{
		name: 'cat.cat1.imageCss.height.md',
		label: 'Category Image Height (Desktop)',
		type: 'text',
		span: 1,
	},
	{
		startOfSection: true,
		sectionTitle: 'Category Image Style',
		name: 'cat.cat1.imageMobile',
		label: 'Category Image (Image Size Must Be Less Than 5MB)',
		type: 'image',
		isRequired: true,
	},
	{
		name: 'cat.cat1.imageMobileCss.width.base',
		label: 'Category Image Width (Mobile)',
		type: 'text',
		span: 1,
	},
	{
		name: 'cat.cat1.imageMobileCss.height.base',
		label: 'Category Image Height (Mobile)',
		type: 'text',
		span: 1,
	},
	{
		name: 'cat.cat1.hide',
		label: 'Hide Category',
		type: 'select',
		options: [
			{ label: 'Show', value: false },
			{ label: 'Hide', value: true },
		],
	},
];

export default data;
