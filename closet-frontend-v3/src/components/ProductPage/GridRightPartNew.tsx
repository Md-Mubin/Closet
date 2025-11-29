'use client';
import {
	Button,
	GridItem,
	HStack,
	Text,
	VStack,
	Box,
	Flex,
	Grid,
	ButtonProps,
	Center,
} from '@chakra-ui/react';
import React, { FC, useEffect, useState } from 'react';
import { Heart, Share2 } from 'lucide-react';
import { toaster } from '../ui/toaster';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { addToCart as addToCartAction } from '@/store/slices/cartSlice';
import { addToNowCart } from '@/store/slices/buyNowSlice';
import { useRouter } from 'next/navigation';
import ProductInfo from './ProductInfo';
import AddToVariantCartButton from './AddToVariantCartButton';
import ShareModal from './ShareModal';

type GridRightPartProps = {
	product: any;
	selectedSize: string;
	setSelectedSize: (size: string) => void;
	selectedColor?: string;
	setSelectedColor?: (color: string) => void;
};

const GridRightPart: FC<GridRightPartProps> = ({
	product,
	selectedSize,
	setSelectedSize,
	selectedColor,
	setSelectedColor,
}) => {
	const dispatch = useAppDispatch();
	const router = useRouter();
	const { cartItems } = useAppSelector(state => state.cart);
	// ⬇️ Add this near your imports or inside the component before return()
	const [quantity, setQuantity] = useState(1);

	// Get available sizes and colors from variations first, then fallback to other sources
	let availableSizes: string[] = [];
	let availableColors: string[] = [];

	// ✅ Memoize stable versions so effect runs only when actual values change
	const sizeKey = availableSizes.join(',');
	const colorKey = availableColors.join(',');

	// Primary Method: Extract from variations if they exist
	if (product?.variations && product.variations.length > 0) {
		const sizeValues = product.variations.reduce((acc: string[], variation: any) => {
			const sizeAttr = variation.attributes?.find((attr: any) => attr.label === 'size');
			if (sizeAttr?.value && !acc.includes(sizeAttr.value)) {
				acc.push(sizeAttr.value);
			}
			return acc;
		}, []);
		availableSizes = sizeValues;

		const colorValues = product.variations.reduce((acc: string[], variation: any) => {
			const colorAttr = variation.attributes?.find((attr: any) => attr.label === 'color');
			if (colorAttr?.value && !acc.includes(colorAttr.value)) {
				acc.push(colorAttr.value);
			}
			return acc;
		}, []);
		availableColors = colorValues;
	}
	// Fallback Method: Use pre-computed arrays if variations don't exist
	else if (product?.sizes && Array.isArray(product.sizes)) {
		availableSizes = product.sizes;
		if (product?.colors && Array.isArray(product.colors)) {
			availableColors = product.colors;
		}
	}
	// Final Fallback: Use customAttributes if neither variations nor computed arrays exist
	else if (product?.customAttributes) {
		availableSizes = product.customAttributes
			.filter((attr: any) => attr.label === 'size')
			.map((attr: any) => attr.value)
			.filter((value: string, index: number, self: string[]) => self.indexOf(value) === index);

		availableColors = product.customAttributes
			.filter((attr: any) => attr.label === 'color')
			.map((attr: any) => attr.value)
			.filter((value: string, index: number, self: string[]) => self.indexOf(value) === index);
	}

	// used use Effect so that auto selects sizs and color

	useEffect(() => {
		if (!selectedSize && availableSizes.length > 0) {
			setSelectedSize(availableSizes[0]);
		}
		if (!selectedColor && availableColors.length > 0) {
			setSelectedColor?.(availableColors[0]);
		}
	}, [sizeKey, colorKey]);

	// Get current variation based on selected size and color
	const currentVariation = product?.variations?.find((variation: any) => {
		const sizeAttr = variation.attributes?.find((attr: any) => attr.label === 'size');
		const colorAttr = variation.attributes?.find((attr: any) => attr.label === 'color');

		return (
			(!selectedSize || sizeAttr?.value === selectedSize) &&
			(!selectedColor || colorAttr?.value === selectedColor)
		);
	});

	// Calculate available stock for current selection
	const currentStock = currentVariation?.stock || 0;

	// Check if specific variation is in cart
	const productId = product?.id || product?._id;
	const baseId = productId;
	const variationPart =
		currentVariation?._id || `${selectedSize || 'no-size'}-${selectedColor || 'no-color'}`;
	const currentUniqueId = `${baseId}-${variationPart}`;
	const isInCart = cartItems.some((item: any) => item.uniqueId === currentUniqueId);

	// Calculate discount percentage if applicable
	const discountPercentage =
		product?.isDiscount && product.discount > 0
			? Math.round(((product.cost - product.price) / product.cost) * 100)
			: product?.discount || 0;

	// Helper function to determine if buttons should be disabled
	const isButtonDisabled = () => {
		// If no variations are available at all, disable buttons
		if (!product?.variations || product.variations.length === 0) return true;

		// If product has variations but no valid variant is selected
		if (product?.variations && product.variations.length > 0 && !currentVariation) return true;

		// If sizes are available but none selected
		if (availableSizes.length > 0 && !selectedSize) return true;

		// If colors are available but none selected
		if (availableColors.length > 0 && !selectedColor) return true;

		// If out of stock
		if (currentStock <= 0) return true;

		return false;
	};
	const handleIncrease = () => {
		if (currentStock && quantity < currentStock) {
			setQuantity(prev => prev + 1);
		}
	};

	const handleDecrease = () => {
		if (quantity > 1) {
			setQuantity(prev => prev - 1);
		}
	};

	const handleAddToCart = (type: 'cart' | 'buyNow') => {
		const primaryImage = currentVariation?.images?.[0]?.[0] || product.image || product.images?.[0];

		// Generate variant name for cart display
		const variantName =
			selectedSize && selectedColor
				? `${selectedSize.toUpperCase()} / ${
						selectedColor.charAt(0).toUpperCase() + selectedColor.slice(1)
				  }`
				: selectedSize
				? selectedSize.toUpperCase()
				: selectedColor
				? selectedColor.charAt(0).toUpperCase() + selectedColor.slice(1)
				: '';

		const item = {
			_id: String(productId),
			id: productId,
			name: product.name,
			price: currentVariation?.price || product.price,
			vat: product.vat || 0,
			image: primaryImage,
			selectedSize,
			selectedColor,
			variationId: currentVariation?._id,
			variantStock: currentStock,
			stock: currentStock,
			variantName,
		};

		if (type === 'cart') dispatch(addToCartAction({ item, qty: quantity }));
		else if (type === 'buyNow') {
			dispatch(addToNowCart({ item, qty: quantity }));
			router.push('/buy-now-cart');
		}

		toaster.create({
			title: `${product.name} has been added to your cart`,
			// type: 'success',
			closable: true,
		});
	};

	return (
		<GridItem>
			<VStack
				align='stretch'
				gap={6}
				py={2}>
				{/* Product Information */}
				<ProductInfo
					product={product}
					currentStock={currentStock}
					selectedSize={selectedSize}
					selectedColor={selectedColor}
				/>

				{/* Spacing */}
				<Box
					h='1px'
					bg='gray.200'
				/>

				<Flex
					flexDirection='column'
					align='flex-start'
					justify='space-between'
					gap={4}>
					{/* Color Selection */}
					{availableColors.length > 0 ? (
						<VStack
							align='start'
							gap={2}
							w='full'>
							<Text
								fontWeight='medium'
								fontSize='sm'>
								Select Color: {selectedColor && <strong>{selectedColor}</strong>}
							</Text>
							<HStack flexWrap='wrap'>
								{availableColors.map((color: string) => (
									<Button
										{...selectButtonCss}
										key={color}
										variant={selectedColor === color ? 'solid' : 'outline'}
										onClick={() => setSelectedColor?.(color)}
										bg={selectedColor === color ? 'black' : 'white'}
										color={selectedColor === color ? 'white' : 'black'}
										_hover={{
											bg: selectedColor === color ? 'gray.800' : 'gray.100',
										}}>
										{color}
									</Button>
								))}
							</HStack>
						</VStack>
					) : (
						<Text
							fontSize='sm'
							color='gray.500'>
							No colors available
						</Text>
					)}

					{/* Size Selection */}
					{availableSizes.length > 0 ? (
						<VStack
							align='start'
							gap={2}
							w='full'>
							<Text
								fontWeight='medium'
								fontSize='sm'>
								Select Size: {selectedSize && <strong>{selectedSize.toUpperCase()}</strong>}
							</Text>
							<HStack flexWrap='wrap'>
								{availableSizes?.map((size: string) => (
									<Button
										{...selectButtonCss}
										key={size}
										variant={selectedSize === size ? 'solid' : 'outline'}
										onClick={() => setSelectedSize(size)}
										bg={selectedSize === size ? 'black' : 'white'}
										color={selectedSize === size ? 'white' : 'black'}
										_hover={{
											bg: selectedSize === size ? 'gray.800' : 'gray.100',
										}}>
										{size}
									</Button>
								))}
							</HStack>
						</VStack>
					) : (
						<Text
							fontSize='sm'
							color='gray.500'>
							No sizes available
						</Text>
					)}

					{/* ✅ Quantity Selection (Same style as Size / Color) */}
					{currentStock > 0 && (
						<VStack
							gap={2}
							align='start'
							w='full'>
							<Text
								fontWeight='medium'
								fontSize='sm'>
								Select Quantity:
							</Text>
							<HStack gap={0}>
								<Button
									onClick={handleDecrease}
									disabled={quantity <= 1}
									{...qtyButtonCss}
									_hover={{ bg: quantity <= 1 ? 'none' : 'gray.100' }}>
									-
								</Button>

								<Center
									borderTop='1px solid black'
									borderBottom='1px solid black'
									h='32px'
									px={4}>
									<Text>{quantity}</Text>
								</Center>

								<Button
									onClick={handleIncrease}
									disabled={quantity >= currentStock}
									{...qtyButtonCss}
									_hover={{ bg: quantity >= currentStock ? 'none' : 'gray.100' }}>
									+
								</Button>
							</HStack>
						</VStack>
					)}

					{/* Action Buttons Grid */}
					<Grid
						mt={4}
						templateColumns='repeat(2, 1fr)'
						gap={2}
						w='full'>
						{/* Add to Cart */}
						<AddToVariantCartButton
							bg={isInCart ? 'green.500' : 'black'}
							onClick={() => handleAddToCart('cart')}
							disabled={isInCart || isButtonDisabled()}
							w='100%'
							_hover={{
								bg: isInCart ? 'green.600' : 'gray.800',
							}}>
							{isInCart ? 'Added to Cart' : 'Add to Cart'}
						</AddToVariantCartButton>

						{/* Shop Now */}
						<Button
							onClick={() => handleAddToCart('buyNow')}
							disabled={isButtonDisabled()}
							w='100%'
							{...showNowButtonCss}>
							Shop Now
						</Button>

						{/* Share on Social Media Button - Below Shop Now */}
						<GridItem
							colStart={2}
							colEnd={3}
							mt={2}
							w='100%'>
							<ShareModal product={product} />
						</GridItem>
					</Grid>
				</Flex>

				{/* <ReviewCarousel /> */}
			</VStack>
		</GridItem>
	);
};

const showNowButtonCss: ButtonProps = {
	h: '48px',
	// bg: 'black',
	background: 'linear-gradient(to right, #f37171, #d25ad3, #a286dd, #41cffd)',
	color: 'white',
	fontWeight: '500',
	fontSize: 'sm',
	textTransform: 'uppercase',
	letterSpacing: '0.5px',
	borderRadius: 'none',
	_hover: {
		// background: 'green',
		background: 'linear-gradient(to right, #bc6dff, #2974ff)',
	},
	_disabled: {
		opacity: 0.5,
		cursor: 'not-allowed',
	},
};

const qtyButtonCss: ButtonProps = {
	borderRadius: 'none',
	variant: 'outline',
	size: 'xs',
	border: '1px solid #000',
};

const selectButtonCss: ButtonProps = {
	borderRadius: 'none',
	size: 'xs',
	border: '1px solid #000',
	textTransform: 'uppercase',
};

export default GridRightPart;
