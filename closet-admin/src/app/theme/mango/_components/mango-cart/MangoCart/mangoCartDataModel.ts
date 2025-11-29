import { generateTextModel } from "@/components/library";

const data: any = [
	{
		startOfSection: true,
		sectionTitle: 'Cart Details Container Style',
		name: 'cart.bg',
		label: 'Background Color',
		type: 'color',
	},
	...generateTextModel('cart.productTitleCss', 'Product Title Style'),
	...generateTextModel('cart.productPriceCss', 'Price Title Style'),
	...generateTextModel('cart.productQtyCss', 'Quantity Title Style'),
	...generateTextModel('cart.productSizeCss', 'Size Title Style'),
];

export default data;