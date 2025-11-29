const data: any = [
	{
		startOfSection: true,
		sectionTitle: 'Hero Image Style',
		name: 'hero.heroImage',
		label: 'Hero Image for Desktop (Image Size Must Be Less Than 5MB)',
		type: 'image',
		isRequired: true,
	},
	{
		name: 'hero.heroImageCss.width.md',
		label: 'Hero Image Width (Desktop)',
		type: 'text',
		span: 1,
	},
	{
		name: 'hero.heroImageCss.height.md',
		label: 'Hero Image Height (Desktop)',
		type: 'text',
		span: 1,
	},
	{
		startOfSection: true,
		sectionTitle: 'Hero Image Style For Mobile',
		name: 'hero.heroImageMobile',
		label: 'Hero Image For Mobile (Image Size Must Be Less Than 5MB)',
		type: 'image',
		isRequired: true,
	},
	{
		name: 'hero.heroImageMobileCss.width.base',
		label: 'Hero Image Width (Mobile)',
		type: 'text',
		span: 1,
	},
	{
		name: 'hero.heroImageMobileCss.height.base',
		label: 'Hero Image Height (Mobile)',
		type: 'text',
		span: 1,
	},
];

export default data;