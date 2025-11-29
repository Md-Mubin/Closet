'use client';
import React, { useState, useEffect } from 'react';
import { Grid, Box, HStack, Text, Portal } from '@chakra-ui/react';
import GridLeftPart from '../ProductPage/GridLeftPart';
import GridRightPart from '../ProductPage/GridRightPartNew';

interface ProductQuickViewModalProps {
	product: any;
	isOpen: boolean;
	onClose: () => void;
}

const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
	product,
	isOpen,
	onClose,
}) => {
	const [selectedImage, setSelectedImage] = useState(product?.images?.[0] || product?.image);
	const [selectedSize, setSelectedSize] = useState('');
	const [selectedColor, setSelectedColor] = useState('');

	// Reset selections when modal opens with new product
	useEffect(() => {
		if (isOpen && product) {
			setSelectedImage(product?.images?.[0] || product?.image);
			setSelectedSize('');
			setSelectedColor('');
		}
	}, [isOpen, product]);

	// Update selected image when color/size changes
	useEffect(() => {
		if (!product) return;

		if (!selectedColor && !selectedSize) {
			setSelectedImage(product?.images?.[0] || product?.image);
			return;
		}

		// Find matching variation
		const matchingVariation = product?.variations?.find((variation: any) => {
			const sizeAttr = variation.attributes?.find((attr: any) => attr.label === 'size');
			const colorAttr = variation.attributes?.find((attr: any) => attr.label === 'color');

			return (
				(!selectedSize || sizeAttr?.value === selectedSize) &&
				(!selectedColor || colorAttr?.value === selectedColor)
			);
		});

		// Update image if variation has specific images
		if (matchingVariation?.images?.[0]?.[0]) {
			setSelectedImage(matchingVariation.images[0][0]);
		} else if (product?.images?.[0]) {
			setSelectedImage(product.images[0]);
		}
	}, [selectedColor, selectedSize, product]);

	// Close on ESC key
	useEffect(() => {
		const handleEscape = (e: KeyboardEvent) => {
			if (e.key === 'Escape' && isOpen) {
				onClose();
			}
		};

		document.addEventListener('keydown', handleEscape);
		return () => document.removeEventListener('keydown', handleEscape);
	}, [isOpen, onClose]);

	// Prevent body scroll when modal is open
	useEffect(() => {
		if (product) {
			setSelectedSize(
				product?.variations?.[0]?.attributes?.find((attr: any) => attr.label === 'size')?.value ||
					''
			);
			setSelectedColor(
				product?.variations?.[0]?.attributes?.find((attr: any) => attr.label === 'color')?.value ||
					''
			);
		}
		if (isOpen) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = 'unset';
		}
		return () => {
			document.body.style.overflow = 'unset';
		};
	}, [isOpen]);

	if (!product || !isOpen) return null;

	return (
		<Portal>
			{/* Backdrop */}
			<Box
				position='fixed'
				top='0'
				left='0'
				right='0'
				bottom='0'
				bg='blackAlpha.600'
				backdropFilter='blur(4px)'
				zIndex='1400'
				onClick={onClose}
			/>

			{/* Modal Content */}
			<Box
				position='fixed'
				top='50%'
				left='50%'
				transform='translate(-50%, -50%)'
				bg='white'
				borderRadius='lg'
				boxShadow='2xl'
				maxW='90vw'
				maxH='90vh'
				w='full'
				zIndex='1500'
				overflow='hidden'
				onClick={e => e.stopPropagation()}>
				{/* Close Button */}
				<Box
					position='absolute'
					top='16px'
					right='16px'
					zIndex='10'
					cursor='pointer'
					bg='white'
					borderRadius='full'
					w='32px'
					h='32px'
					display='flex'
					alignItems='center'
					justifyContent='center'
					boxShadow='md'
					_hover={{ bg: 'gray.100' }}
					onClick={onClose}>
					<svg
						width='16'
						height='16'
						viewBox='0 0 16 16'
						fill='none'
						xmlns='http://www.w3.org/2000/svg'>
						<path
							d='M12 4L4 12M4 4L12 12'
							stroke='currentColor'
							strokeWidth='2'
							strokeLinecap='round'
						/>
					</svg>
				</Box>

				{/* Modal Body */}
				<Box
					p={{ base: 4, md: 6 }}
					overflowY='auto'
					maxH='90vh'>
					{/* Breadcrumb Navigation */}
					<Box pb={4}>
						<HStack
							gap={2}
							fontSize='xs'
							color='gray.600'>
							<Text
								_hover={{ color: 'black' }}
								cursor='pointer'>
								Home
							</Text>
							<Text>/</Text>
							<Text
								_hover={{ color: 'black' }}
								cursor='pointer'>
								Products
							</Text>
							<Text>/</Text>
							<Text
								color='black'
								fontWeight='500'>
								{product?.name}
							</Text>
						</HStack>
					</Box>

					{/* Main Product Grid */}
					<Grid
						templateColumns={{ base: '1fr', lg: '1fr 1fr' }}
						gap={{ base: 4, lg: 8 }}>
						<GridLeftPart
							product={product}
							selectedImage={selectedImage}
							setSelectedImage={setSelectedImage}
						/>

						<GridRightPart
							product={product}
							selectedSize={selectedSize}
							setSelectedSize={setSelectedSize}
							selectedColor={selectedColor}
							setSelectedColor={setSelectedColor}
						/>
					</Grid>
				</Box>
			</Box>
		</Portal>
	);
};

export default ProductQuickViewModal;
