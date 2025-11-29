const data = [
	// CONTAINER
	{
		startOfSection: true,
		sectionTitle: 'Container Style',
		name: 'navbar.css.bg',
		label: 'Navbar Background Color',
		type: 'color',
		span: 1,
	},
	{
		name: 'navbar.css.color',
		label: 'Navbar Text Color',
		type: 'color',
		span: 1,
	},
	{
		name: 'navbar.css.height.md',
		label: 'Navbar Height (Desktop)',
		type: 'text',
		span: 1,
	},
	{
		name: 'navbar.css.height.base',
		label: 'Navbar Height (Mobile)',
		type: 'text',
		span: 1,
	},
	{
		name: 'navbar.css.paddingX.md',
		label: 'Navbar Horizontal Padding (Desktop)',
		type: 'number',
		span: 1,
	},
	{
		name: 'navbar.css.paddingX.base',
		label: 'Navbar Horizontal Padding (Mobile)',
		type: 'number',
		span: 1,
	},
	// NAVIGATION ITEMS
	{
		startOfSection: true,
		sectionTitle: 'Navigation Items Style',
		name: 'navbar.navItems',
		label: 'Navigation Items List',
		isRequired: true,
		type: 'category-collection-array',
	},
	{
		name: 'navbar.css.gap.md',
		label: 'Navigation Items Gap (Desktop)',
		type: 'number',
		span: 1,
	},
	{
		name: 'navbar.css.gap.base',
		label: 'Navigation Items Gap (Mobile)',
		type: 'number',
		span: 1,
	},
	{
		name: 'navbar.css.alignItems.md',
		label: 'Navigation Items Vertical Align (Desktop)',
		type: 'flex-align',
		span: 1,
	},
	{
		name: 'navbar.css.alignItems.base',
		label: 'Navigation Items Vertical Align (Mobile)',
		type: 'flex-align',
		span: 1,
	},
	{
		name: 'navbar.navItemsCss.fontSize.md',
		label: 'Navigation Items Font Size (Desktop)',
		type: 'number',
		span: 1,
	},
	{
		name: 'navbar.navItemsCss.fontSize.base',
		label: 'Navigation Items Font Size (Mobile)',
		type: 'number',
		span: 1,
	},
	{
		name: 'navbar.navItemsCss.fontFamily',
		label: 'Navigation Items Font Family',
		type: 'font',
	},
	// LOGO
	{
		startOfSection: true,
		sectionTitle: 'Logo Style',
		name: 'navbar.navLogo',
		label: 'Logo',
		type: 'image',
		isRequired: true,
	},
	{
		name: 'navbar.logoCss.width.md',
		label: 'Logo Width (Desktop)',
		type: 'text',
		span: 1,
	},
	{
		name: 'navbar.logoCss.width.base',
		label: 'Logo Width (Mobile)',
		type: 'text',
		span: 1,
	},
	{
		name: 'navbar.logoCss.height.md',
		label: 'Logo Height (Desktop)',
		type: 'text',
		span: 1,
	},
	{
		name: 'navbar.logoCss.height.base',
		label: 'Logo Height (Mobile)',
		type: 'text',
		span: 1,
	},
];

export default data;