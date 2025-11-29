export interface FooterSection {
	title: string;
	links: string[];
}

export const footerLinksData = [
	{
		title: 'About Closet 24/7',
		links: [
			{
				name: 'Although today online brands have started to release our smartphone Hit. Management Hit Trial Copenhagen.',
				route: '/',
			},
			{ name: 'Contact Us', route: '/' },
		],
	},
	{
		title: 'Customer Service',
		links: [
			{ name: 'Returns Policy', route: '/returns' },
			{ name: 'Privacy Policy', route: '/privacy-policy' },
			{ name: 'Contact Us', route: '/contact-us' },
		],
	},
	{
		title: 'Quick Links',
		links: [
			{ name: 'About Us', route: '/about-us' },
			{ name: 'Advanced Search', route: '/search' },
			{ name: 'Orders and Returns', route: '/returns' },
		],
	},
];

export const socialLinks = [
	{ name: 'Facebook', icon: 'facebook' },
	{ name: 'Twitter', icon: 'twitter' },
	{ name: 'Instagram', icon: 'instagram' },
	{ name: 'LinkedIn', icon: 'linkedin' },
	{ name: 'YouTube', icon: 'youtube' },
];

export const paymentMethods = [
	'visa',
	'mastercard',
	'amex',
	'paypal',
	'apple-pay',
	'google-pay',
	'stripe',
	'klarna',
	'afterpay',
	'shopify',
	'amazon',
	'target',
	'walmart',
	'ebay',
	'alibaba',
	'rakuten',
	'zalando',
	'otto',
	'myntra',
	'flipkart',
	'snapdeal',
	'paytm',
	'phonepe',
	'gpay',
	'bhim',
	'mobikwik',
	'freecharge',
	'airtel',
	'jio',
	'vodafone',
];
