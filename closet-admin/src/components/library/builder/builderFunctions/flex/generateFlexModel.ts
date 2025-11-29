const generateFlexModel = (key: string, title?: string) => [
	{
		startOfSection: true,
		sectionTitle: title,
		name: `${key}.flexDirection.md`,
		label: 'Flex Direction (Desktop)',
		type: 'flex-direction',
		span: 1,
	},
	{
		name: `${key}.flexDirection.base`,
		label: 'Flex Direction (Mobile)',
		type: 'flex-direction',
		span: 1,
	},
	{
		name: `${key}.justifyContent.md`,
		label: 'Justify Content (Desktop)',
		type: 'flex-justify',
		span: 1,
	},
	{
		name: `${key}.justifyContent.base`,
		label: 'Justify Content (Mobile)',
		type: 'flex-justify',
		span: 1,
	},
	{
		name: `${key}.alignItems.md`,
		label: 'Align Items (Desktop)',
		type: 'flex-align',
		span: 1,
	},
	{
		name: `${key}.alignItems.base`,
		label: 'Align Items (Mobile)',
		type: 'flex-align',
		span: 1,
	},
	{
		name: `${key}.height.md`,
		label: 'Height (Desktop)',
		type: 'text',
		span: 1,
	},
	{
		name: `${key}.height.base`,
		label: 'Height (Mobile)',
		type: 'text',
		span: 1,
	},
	{
		name: `${key}.width.md`,
		label: 'Width (Desktop)',
		type: 'text',
		span: 1,
	},
	{
		name: `${key}.width.base`,
		label: 'Width (Mobile)',
		type: 'text',
		span: 1,
	},
	{
		name: `${key}.gap.md`,
		label: 'Gap (Desktop)',
		type: 'text',
		span: 1,
	},
	{
		name: `${key}.gap.base`,
		label: 'Gap (Mobile)',
		type: 'text',
		span: 1,
	},
	{
		name: `${key}.paddingX.md`,
		label: 'Padding Horizontal (Desktop)',
		type: 'text',
		span: 1,
	},
	{
		name: `${key}.paddingX.base`,
		label: 'Padding Horizontal (Mobile)',
		type: 'text',
		span: 1,
	},
	{
		name: `${key}.paddingY.md`,
		label: 'Padding Vertical (Desktop)',
		type: 'text',
		span: 1,
	},
	{
		name: `${key}.paddingY.base`,
		label: 'Padding Vertical (Mobile)',
		type: 'text',
		span: 1,
	},
	{
		name: `${key}.flex`,
		label: 'Flex',
		type: 'text',
		span: 1,
	},
	{
		name: `${key}.bg`,
		label: 'Background Color',
		type: 'color',
		span: 1,
	},
];

export default generateFlexModel;
