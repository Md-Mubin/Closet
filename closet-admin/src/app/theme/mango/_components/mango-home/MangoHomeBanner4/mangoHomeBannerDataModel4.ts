const data: any = [
	{
		startOfSection: true,
		sectionTitle: 'Banner Image Style',
		name: 'banner4.image',
		label: 'Banner Image (Image Size Must Be Less Than 5MB)',
		type: 'image',
		isRequired: true,
	},
	{
		name: 'banner4.imageCss.width.md',
		label: 'Banner Image Width (Desktop)',
		type: 'text',
		span: 1,
	},
	{
		name: 'banner4.imageCss.height.md',
		label: 'Banner Image Height (Desktop)',
		type: 'text',
		span: 1,
	},
	{
		startOfSection: true,
		sectionTitle: 'Banner Image Style',
		name: 'banner4.imageMobile',
		label: 'Banner Image (Image Size Must Be Less Than 5MB)',
		type: 'image',
		isRequired: true,
	},
	{
		name: 'banner4.imageMobileCss.width.base',
		label: 'Banner Image Width (Mobile)',
		type: 'text',
		span: 1,
	},
	{
		name: 'banner4.imageMobileCss.height.base',
		label: 'Banner Image Height (Mobile)',
		type: 'text',
		span: 1,
	},
	{
		name: 'banner4.hide',
		label: 'Hide Banner',
		type: 'select',
		options: [
			{ label: 'Show', value: false },
			{ label: 'Hide', value: true },
		],
	},
];

export default data;