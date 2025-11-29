const faqModel = [
	{
		name: 'faqPage.title',
		label: 'Page Title',
		type: 'text',
		isRequired: true,
	},
	{
		name: 'faqPage.subTitle',
		label: 'Page Sub-Title',
		type: 'textarea',
	},
	{
		name: 'faq',
		label: 'Frequently Asked Questions',
		type: 'custom-section-array',
		isRequired: false,
		section: {
			addBtnText: 'Add FAQ',
			title: 'Add FAQ',
		},
	},
];

export default faqModel;
