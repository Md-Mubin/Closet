import { SidebarItemType } from './types';

const sidebar: SidebarItemType[] = [
	{
		title: 'Dashboard',
		href: '/',
		icon: 'home',
		path: 'dashboard',
	},
	{
		title: 'Banners',
		href: '/banners',
		icon: 'shop',
		path: 'banners',
	},

	// {
	// 	title: 'POS',
	// 	href: '/pos',
	// 	icon: 'barcode',
	// 	path: 'pos',
	// },
	// {

	{
		startOfSection: true,
		sectionTitle: 'Content Management',
		title: 'Contents',
		href: '/contents',
		icon: 'order',
		path: 'contents',
	},
	{
		title: 'SEO',
		href: '/seo',
		icon: 'settings-fill',
		path: 'seo',
	},
	{
		startOfSection: true,
		sectionTitle: 'Order Management',
		title: 'Order',
		href: '/orders',
		icon: 'order',
		path: 'orders',
	},
	{
		title: 'Payments',
		href: '/payments',
		icon: 'payment',
		path: 'payments',
	},
	// {.
	// 	title: 'Purchase',
	// 	href: '/purchases',
	// 	icon: 'purchase',
	// 	path: 'purchases',
	// },
	{
		title: 'Delivery',
		href: '/deliveries',
		icon: 'delivery-fill',
		path: 'deliveries',
	},

	{
		title: 'Fraud Checker',
		href: '/fraud-checker',
		icon: 'fraud-checker',
		path: 'fraud-checker',
	},

	{
		startOfSection: true,
		sectionTitle: 'Product Management',
		title: 'Products',
		href: '/products',
		icon: 'product',
		path: 'products',
	},
	{
		title: 'Reviews',
		href: '/reviews',
		icon: 'product',
		path: 'reviews',
	},

	{
		title: 'Categories',
		href: '/categories',
		icon: 'category',
		path: 'categories',
	},

	{
		title: 'Coupons',
		href: '/coupons',
		icon: 'discount',
		path: 'coupons',
	},
	{
		title: 'Brands',
		href: '/brands',
		icon: 'brand-alt',
		path: 'brands',
	},
	{
		title: 'Collections',
		href: '/collections',
		icon: 'collections',
		path: 'collections',
	},
	{
		title: 'Colors',
		href: '/colors',
		icon: 'order',
		path: 'colors',
	},
	{
		title: 'Sizes',
		href: '/sizes',
		icon: 'order',
		path: 'sizes',
	},
	{
		startOfSection: true,
		sectionTitle: 'Inventory Management',
		title: 'Inventory',
		href: '/inventory',
		icon: 'product',
		path: 'inventory',
	},
	
	// {
		
	{
		startOfSection: true,
		sectionTitle: 'Product Attributes',
		title: 'Damages',
		href: '/damages',
		icon: 'damage',
		path: 'adjustments/damages',
	},
	{
		title: 'Returns',
		href: '/return',
		icon: 'return',
		path: 'returns',
	},
	{
		startOfSection: true,
		sectionTitle: 'Customer Management',
		title: 'Customers',
		href: '/customers',
		icon: 'customer',
		path: 'customers',
	},
	// {
	// 	title: 'Email Subscriptions',
	// 	href: '/email-subscriptions',
	// 	icon: 'expense',
	// 	path: 'email-subscriptions',
	// },
	{
		title: 'Customer Groups',
		href: '/groups',
		icon: 'customers',
		path: 'groups',
	},
	// {
	// 	title: 'Suppliers',
	// 	href: '/suppliers',
	// 	icon: 'supplier',
	// 	path: 'suppliers',
	// },
	// {
	// 	startOfSection: true,
	// 	sectionTitle: 'Expenses',
	// 	title: 'Expenses',
	// 	href: '/expenses',
	// 	icon: 'expense',
	// 	path: 'expenses',
	// },
	// {
	// 	title: 'Expense Cateogry',
	// 	href: '/expense-categories',
	// 	icon: 'category',
	// 	path: 'expense-categories',
	// },
	// {
	// 	title: 'Payments',
	// 	href: '/payments',
	// 	icon: 'payment',
	// 	path: 'payments',
	// },
	// {
	// 	title: 'Payment Accounts',
	// 	href: '/payment-account',
	// 	icon: 'expense',
	// 	path: 'payment-accounts',
	// },
	// {
	// 	title: 'Pending Refunds',
	// 	href: '/pending-refunds',
	// 	icon: 'expense',
	// 	path: 'pending-refunds',
	// },
	// {
	// 	startOfSection: true,
	// 	sectionTitle: 'Assets',
	// 	title: 'Assets',
	// 	href: '/assets',
	// 	icon: 'dashboard',
	// 	path: 'assets',
	// },

	{
		startOfSection: true,
		sectionTitle: 'Admin Management',
		title: 'Roles',
		href: '/roles',
		icon: 'role',
		path: 'roles',
	},
	{
		sectionTitle: 'Users',
		title: 'Users',
		href: '/users',
		icon: 'user',
		path: 'users',
	},

	{
		startOfSection: true,
		sectionTitle: 'Configuration',
		title: 'Settings',
		href: '/settings',
		icon: 'settings-fill',
		path: 'settings',
	},

	{
		startOfSection: true,
		sectionTitle: 'Reports',
		title: 'Profit/Loss Report',
		href: '/reports/profit-loss',
		icon: 'report',
		path: '/reports/profit-loss',
	},

	{
		title: 'Top Products',
		href: '/reports/top-products',
		icon: 'report',
		path: 'top-products',
	},
	{
		title: 'Low Stock',
		href: '/reports/low-stock',
		icon: 'report',
		path: 'reports/low-stock',
	},
	{
		title: 'Top Customers',
		href: '/reports/top-customers',
		icon: 'report',
		path: 'reports/top-customers',
	},
	// {
	// 	title: 'Customer Ledger',
	// 	href: '/customer-ledger',
	// 	icon: 'report',
	// 	path: 'ledgers',
	// },
	// {
	// 	title: 'Supplier Ledger',
	// 	href: '/supplier-ledger',
	// 	icon: 'report',
	// 	path: 'supplier-ledger',
	// },
	{
		title: 'SMS Log',
		href: '/reports/sms-log',
		icon: 'report',
		path: 'reports/sms-log',
	},
];

export default sidebar;
