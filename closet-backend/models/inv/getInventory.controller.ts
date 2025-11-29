import { Response } from 'express';
import { ProtectedRequestType } from '../../lib/types/controller.types.js';
import { Product } from '../../models/index.js';

type RequestType = ProtectedRequestType & {
	queryHelper?: any;
	store?: any;
	meta?: {
		search?: string;
		sort?: string;
		page?: number;
		limit?: number;
		skip?: number;
		fields?: string;
		docsInPage?: number;
		totalDocs?: number;
		totalPages?: number;
	};
};

type InventoryItem = {
	id: string;
	name: string;
	productId: string;
	variantId?: string;
	sku?: string;
	size?: string;
	color?: string;
	stock: number;
	price: number;
	cost: number;
	location?: string;
	image?: string;
	type: 'product' | 'variant';
	category?: string;
	brand?: string;
	shop?: string;
};

const listInventoryWithVariants = () => {
	return async (req: RequestType, res: Response): Promise<Response> => {
		try {
			// Get pagination data from middleware
			const { sort = '-createdAt', limit = 16, skip = 0, page = 1, search = '' } = req.meta || {};
			const stockFilter = req.query.stockFilter as string;

			// Build search query
			let query: any = { isActive: true };
			if (search) {
				query.$or = [
					{ name: { $regex: search, $options: 'i' } },
					{ sku: { $regex: search, $options: 'i' } },
					{ 'variations.name': { $regex: search, $options: 'i' } },
					{ 'variations.sku': { $regex: search, $options: 'i' } },
				];
			}

			// Fetch products with their variations
			const products = await Product.find(query)
				.populate('category', 'name')
				.populate('brand', 'name')
				.select('name sku stock price cost image images variations category shop colors sizes')
				.sort(sort);

			const inventoryList: InventoryItem[] = [];

			products.forEach((product: any) => {
				const getAttributeValues = (
					attributes: any[],
					productColors?: string[],
					productSizes?: string[]
				) => {
					let size = '';
					let color = '';

					if (attributes && attributes.length > 0) {
						// Look for size/color in variation attributes
						const sizeAttr = attributes.find(
							attr =>
								attr.label?.toLowerCase().includes('size') ||
								attr.label?.toLowerCase().includes('dimension')
						);
						const colorAttr = attributes.find(
							attr =>
								attr.label?.toLowerCase().includes('color') ||
								attr.label?.toLowerCase().includes('colour')
						);
						size = sizeAttr?.value || '';
						color = colorAttr?.value || '';
					}

					// Fallback to product-level colors and sizes if not found in attributes
					if (!color && productColors && productColors.length > 0) {
						color = productColors.join(', ');
					}
					if (!size && productSizes && productSizes.length > 0) {
						size = productSizes.join(', ');
					}

					return { size, color };
				};

				// Add main product (if it has variations, only add if it has its own stock)
				if (!product.variations || product.variations.length === 0 || product.stock > 0) {
					const { size, color } = getAttributeValues([], product.colors, product.sizes);

					inventoryList.push({
						id: `product_${product._id}`,
						name: product.name,
						productId: product._id.toString(),
						sku: product.sku || '',
						size,
						color,
						stock: product.stock,
						price: product.price,
						cost: product.cost || 0,

						image: product.image || (product.images && product.images[0]) || '',
						type: 'product',
						category: product.category?.name || '',
						brand: product.brand?.name || '',
						shop: product.shop?.name || '',
					});
				}

				// Add variations
				if (product.variations && product.variations.length > 0) {
					product.variations.forEach((variation: any) => {
						const { size, color } = getAttributeValues(
							variation.attributes,
							product.colors,
							product.sizes
						);
						const displayName = `${product.name}${variation.name ? ` - ${variation.name}` : ''}`;

						inventoryList.push({
							id: `variant_${product._id}_${variation._id}`,
							name: displayName,
							productId: product._id.toString(),
							variantId: variation._id.toString(),
							sku: variation.sku || product.sku || '',
							size,
							color,
							stock: variation.stock || 0,
							price: variation.price,
							cost: variation.cost || product.cost || 0,
							image:
								(variation.images && variation.images[0]) ||
								product.image ||
								(product.images && product.images[0]) ||
								'',
							type: 'variant',
							category: product.category?.name || '',
							brand: product.brand?.name || '',
							shop: product.shop?.name || '',
						});
					});
				}
			});

			// Filter by stock if requested
			let filteredList = inventoryList;
			if (stockFilter === 'inStock') {
				filteredList = inventoryList.filter(item => item.stock > 0);
			} else if (stockFilter === 'outOfStock') {
				filteredList = inventoryList.filter(item => item.stock === 0);
			}

			// Apply pagination to the filtered list
			const totalDocs = filteredList.length;
			const totalPages = Math.ceil(totalDocs / limit);
			const paginatedList = filteredList.slice(skip, skip + limit);

			// Update req.meta with pagination info (following the pattern from other controllers)
			if (req.meta) {
				req.meta.docsInPage = paginatedList.length;
				req.meta.totalDocs = totalDocs;
				req.meta.totalPages = totalPages;
			}

			return res.status(200).json({
				doc: paginatedList,
				// Include meta information following the existing pattern
				...req.meta,
				summary: {
					totalProducts: products.length,
					totalInventoryItems: totalDocs,
					inStock: filteredList.filter(item => item.stock > 0).length,
					outOfStock: filteredList.filter(item => item.stock === 0).length,
					totalValue: filteredList.reduce((sum, item) => sum + item.price * item.stock, 0),
					totalCostValue: filteredList.reduce((sum, item) => sum + item.cost * item.stock, 0),
				},
			});
		} catch (error: any) {
			console.error('Error listing inventory with variants:', error.message);
			return res.status(500).json({
				success: false,
				message: 'Internal server error',
				error: error.message,
			});
		}
	};
};

export default listInventoryWithVariants;
