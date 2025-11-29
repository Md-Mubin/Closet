const generateTopBannerModel = (key: string, title?: string) => [
	{
		startOfSection: true,
		sectionTitle: title,
		name: 'topBanner.content',
		label: 'Enter Content',
		type: 'text',
	},
	{
		name: `${key}.bg`,
		label: 'Background Color',
		type: 'color',
		span: 1,
	},
	{
		name: `${key}.color`,
		label: 'Color',
		type: 'color',
		span: 1,
	},
	{
		name: `${key}.height`,
		label: 'Height',
		type: 'text',
		span: 1,
	},
	{
		name: `${key}.width`,
		label: 'Width',
		type: 'text',
		span: 1,
	},
	{
		name: `${key}.padding`,
		label: 'Padding',
		type: 'number',
		span: 1,
	},
	{
		name: `${key}.paddingVertical`,
		label: 'Padding Vertical',
		type: 'number',
		span: 1,
	},
	{
		name: `${key}.justifyContent`,
		label: 'Justify Content',
		type: 'flex-justify',
		span: 1,
	},
	{
		name: `${key}.alignItems`,
		label: 'Align Items',
		type: 'flex-align',
		span: 1,
	},
];

export default generateTopBannerModel;