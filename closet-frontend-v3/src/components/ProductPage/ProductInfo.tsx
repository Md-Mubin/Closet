'use client';
import React from 'react';
import { Box, Text, Heading, HStack, Badge } from '@chakra-ui/react';
import ProductRating from './ProductRating';

interface ProductInfoProps {
	product: any;
	currentStock?: number;
	selectedSize?: string;
	selectedColor?: string;
}

const ProductInfo: React.FC<ProductInfoProps> = ({
	product,
	currentStock,
	selectedSize,
	selectedColor,
}) => {
	const discountPercentage = product.oldPrice
		? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
		: 0;

	const stockText =
		currentStock !== undefined
			? currentStock > 0
				? `✓ ${currentStock} in stock${
						selectedSize || selectedColor
							? ` (${[selectedSize?.toUpperCase(), selectedColor].filter(Boolean).join(' / ')})`
							: ''
				  }`
				: `✗ Out of stock${
						selectedSize || selectedColor
							? ` (${[selectedSize?.toUpperCase(), selectedColor].filter(Boolean).join(' / ')})`
							: ''
				  }`
			: product.inStock
			? '✓ In Stock'
			: '✗ Out of Stock';

	return (
		<Box>
			{/* Brand */}
			{product?.category && (
				<Text
					fontSize='xs'
					color='gray.600'
					textTransform='uppercase'
					letterSpacing='wider'
					fontWeight='500'
					mb={2}
				>
					{product?.category?.name}
				</Text>
			)}

			{/* ✅ Title (Now Below Price) */}
			<Heading
				size={{ base: 'xl', md: '3xl' }}
				fontWeight='500'
				lineHeight='1.3'
				color='gray.900'
				textTransform='capitalize'
				mb={3}
				fontFamily={'Alegreya'}
			>
				{product?.name}
			</Heading>

			{/* Rating */}

			<ProductRating
				rating={product?.rating}
				reviewCount={product?.ratingCount || 0}
			/>

			{/* ✅ Price (Moved Above Title) */}
			<HStack gap={3} mb={4}>
				<Text
					fontSize='xl'
					fontWeight='600'
					color='black'
					fontFamily={'Alegreya'}
				>
					৳ {product.price.toLocaleString()}
				</Text>
				{product?.oldPrice && (
					<>
						<Text
							fontSize='lg'
							color='gray.400'
							textDecoration='line-through'
							fontFamily={'Alegreya'}
						>
							৳ {product?.oldPrice?.toLocaleString()}
						</Text>
						{discountPercentage > 0 && (
							<Badge
								bg='red.500'
								color='white'
								fontSize='xs'
								px={2}
								py={1}
								borderRadius='none'
							>
								-{discountPercentage}%
							</Badge>
						)}
					</>
				)}
			</HStack>

			{/* Description */}
			{/* {product?.shortDescription && (
				<Text
					fontSize='sm'
					color='gray.600'
					lineHeight='1.5'
					mb={3}>
					{product?.shortDescription}
				</Text>
			)} */}

			{/* SKU and Dynamic Stock */}
			<Box mb={4}>
				{product.sku && (
					<Text fontSize='xs' color='gray.500' mb={1}>
						<Text as='span' fontWeight='500'>
							SKU:
						</Text>{' '}
						{product.sku}
					</Text>
				)}

				<Text
					fontSize='xs'
					color={currentStock && currentStock > 0 ? 'green.600' : 'red.600'}
					fontWeight='500'
					textTransform='uppercase'
					letterSpacing='0.5px'
				>
					{stockText}
				</Text>
			</Box>

			{product?.description && (
				<Text fontSize='sm' color='gray.700' lineHeight='1.6'>
					{product?.description}
				</Text>
			)}
		</Box>
	);
};

export default ProductInfo;
