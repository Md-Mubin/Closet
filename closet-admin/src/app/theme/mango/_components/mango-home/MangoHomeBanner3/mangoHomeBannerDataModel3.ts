const data: any = [
	{
		startOfSection: true,
		sectionTitle: 'Banner Image Style',
		name: 'banner3.image',
		label: 'Banner Image (Image Size Must Be Less Than 5MB)',
		type: 'image',
		isRequired: true,
	},
	{
		name: 'banner3.imageCss.width.md',
		label: 'Banner Image Width (Desktop)',
		type: 'text',
		span: 1,
	},
	{
		name: 'banner3.imageCss.height.md',
		label: 'Banner Image Height (Desktop)',
		type: 'text',
		span: 1,
	},
	{
		startOfSection: true,
		sectionTitle: 'Banner Image Style',
		name: 'banner3.imageMobile',
		label: 'Banner Image (Image Size Must Be Less Than 5MB)',
		type: 'image',
		isRequired: true,
	},
	{
		name: 'banner3.imageMobileCss.width.base',
		label: 'Banner Image Width (Mobile)',
		type: 'text',
		span: 1,
	},
	{
		name: 'banner3.imageMobileCss.height.base',
		label: 'Banner Image Height (Mobile)',
		type: 'text',
		span: 1,
	},
	{
		name: 'banner3.hide',
		label: 'Hide Banner',
		type: 'select',
		options: [
			{ label: 'Show', value: false },
			{ label: 'Hide', value: true },
		],
	},
];

export default data;