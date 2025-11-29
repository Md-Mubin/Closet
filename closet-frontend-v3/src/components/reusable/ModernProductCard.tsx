'use client';
import {
	Box,
	HStack,
	Image,
	Text,
	VStack,
	Badge,
	Flex,
	useDisclosure,
	TextProps,
} from '@chakra-ui/react';
import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '../contexts/CartContext';
import { Star } from 'lucide-react';
import ProductQuickViewModal from './ProductQuickViewModal';
import SpaceBetween from './containers/SpaceBetween';

const ModernProductCard = ({ product }: any) => {
	const { cart, addToCart } = useCart();
	const [isHovered, setIsHovered] = useState(false);
	const [isWishlisted, setIsWishlisted] = useState(false);

	// Modal state
	const { open: isOpen, onOpen, onClose } = useDisclosure();

	const isInCart = cart.some(
		item => item.id === product.id && item.size === product.sizes[0]
	);

	const handleAddToCart = (e: React.MouseEvent) => {
		e.preventDefault();
		e.stopPropagation();
		onOpen();
	};

	const handleShopNow = (e: React.MouseEvent) => {
		e.preventDefault();
		e.stopPropagation();
		onOpen();
	};

	const discountPercentage = product.oldPrice
		? Math.round(
				((product.oldPrice - product?.price) / product?.oldPrice) * 100
		  )
		: 0;

	return (
		<>
			<Box {...containerCss}>
				<Link href={`/product/${product?.slug || product?.id}`}>
					<Box
						position='relative'
						overflow='hidden'
						onMouseEnter={() => setIsHovered(true)}
						onMouseLeave={() => setIsHovered(false)}
					>
						{discountPercentage > 0 && (
							<Badge {...badgeCss} bg='red.500'>
								-{discountPercentage}%
							</Badge>
						)}
						{/* New Badge */}
						{product.isNew && (
							<Badge {...badgeCss} bg='green.500'>
								NEW
							</Badge>
						)}
						{/* Product Image */}
						<Box w='full' h={{ base: '194px', md: '216px', lg: '274px' }}>
							<Image
								src={
									isHovered && product.images[1]
										? product?.images[1]
										: product?.images[0] ?? product?.image
								}
								alt={product?.name}
								{...imageCss}
								transform={isHovered ? 'scale(1.05)' : 'scale(1)'}
							/>
						</Box>
					</Box>
				</Link>
				<Link href={`/product/${product?.slug || product?.id}`}>
					<Flex
						textAlign='center'
						flexDir='column'
						align='center'
						justify='center'
						py={3}
						pt={4}
						px={2}
						gap='4px'
					>
						{/* Brand */}
						{product?.brand && (
							<Text {...brandTextCss}>{product?.category?.name}</Text>
						)}
						<Text {...nameCss}>{product?.name}</Text>
						{/* Rating */}
						{/* {product.rating && (
							<Rating
								rating={4}
								count={product.ratingCount || 0}
							/>
						)} */}
						{/* Price */}
						<Flex flexDir='column' align='center' justify='center'>
							<HStack gap='8px' align='center'>
								{/* Fixed height for price consistency */}
								<Text {...priceCss}>৳ {product?.price.toLocaleString()}</Text>
								{product?.oldPrice && (
									<Text {...oldPriceCss} color={''}>
										৳ {product?.oldPrice.toLocaleString()}
									</Text>
								)}
							</HStack>
							{/* {product?.colors && product?.colors?.length > 1 && <Colors data={product?.colors} />} */}
						</Flex>
					</Flex>
				</Link>
				<Flex flex={1} align='flex-end' w='full' mb={2}>
					<Box
						{...quickAtcCss}
						background={
							'linear-gradient(to right, #f37171, #d25ad3, #a286dd, #41cffd)'
						}
						_hover={{
							bg: 'linear-gradient(to right, #bc6dff, #2974ff)',
						}}
						onClick={handleShopNow}
					>
						Shop Now
					</Box>
				</Flex>
			</Box>
			{/* Product Quick View Modal */}
			<ProductQuickViewModal
				product={product}
				isOpen={isOpen}
				onClose={onClose}
			/>
		</>
	);
};

const Rating = ({ rating, count }: { rating: number; count: number }) => (
	<HStack gap='4px' align='center'>
		{[...Array(5)].map((_, i) => (
			<Star
				key={i}
				size={12}
				fill={i < Math.floor(rating!) ? '#FFD700' : 'none'}
				color={i < Math.floor(rating!) ? '#FFD700' : '#E2E8F0'}
			/>
		))}
		<Text fontSize='xs' color='gray.500' ml='4px'>
			({count || 0})
		</Text>
	</HStack>
);

const Colors = ({ data }: { data: any[] }) => (
	<HStack align='center' gap='4px' mt='6px'>
		{data?.slice(0, 3)?.map((color: any, index: number) => (
			<Box
				key={index}
				w='20px'
				h='16px'
				borderRadius='none'
				bg={color.toLowerCase()}
				border='2px solid'
				borderColor='gray.200'
				cursor='pointer'
				_hover={{
					borderColor: 'gray.400',
					transform: 'scale(1.1)',
				}}
				transition='all 0.2s ease'
			/>
		))}
		{data?.length > 3 && (
			<Text fontSize='xs' color='gray.500'>
				+{data?.length - 3}
			</Text>
		)}
	</HStack>
);

// Updated with Alegreya font
const nameCss: TextProps = {
	fontFamily: "'Alegreya', serif",
	// fontSize: '16px',
	fontSize: '20px',
	// fontWeight: '500',
	fontWeight: '700',
	color: 'gray.900',
	lineHeight: '1.4',
	overflow: 'hidden',
	textOverflow: 'ellipsis',
	display: '-webkit-box',
	lineClamp: 2,
	boxOrient: 'vertical',
};

const brandTextCss: TextProps = {
	fontSize: '10px',
	color: 'gray.500',
	textTransform: 'uppercase',
	letterSpacing: 'wider',
	fontWeight: '600',
};

// New style for price with Alegreya font
const priceCss: TextProps = {
	fontFamily: "'Alegreya', serif",
	fontSize: '18px',
	fontWeight: '800',
	// color: 'black',
};

// New style for old price
const oldPriceCss: TextProps = {
	fontFamily: "'Alegreya', serif",
	fontSize: 'xs',
	color: 'gray.400',
	textDecoration: 'line-through',
	fontWeight: 'medium',
};

const containerCss = {
	display: 'flex',
	flexDir: 'column',
	flex: 1,
	position: 'relative',
	bg: 'white',
	overflow: 'hidden',
	transition: 'all 0.3s ease',
	minH: { base: '240px', md: '294px', lg: '308px' },
	w: 'full',
	maxW: '320px',
	mx: 'auto',
	cursor: 'pointer',
	border: 'none',
	borderRadius: 'none',
};

const quickAtcCss = {
	w: 'full',
	display: 'flex',
	bg: 'blue',
	alignItems: 'flex-end',
	justifyContent: 'center',
	color: 'white',
	py: '12px',
	textAlign: 'center',
	fontSize: '12px',
	fontWeight: 'medium',
	transition: 'all 0.3s ease',
	cursor: 'pointer',
	zIndex: '2',
};

const badgeCss = {
	position: 'absolute',
	top: '12px',
	right: '12px',
	color: 'white',
	fontSize: 'xs',
	fontWeight: 'bold',
	px: '8px',
	py: '4px',
	borderRadius: 'md',
	zIndex: '2',
};

const hoverBtnCss = {
	borderRadius: 'full',
	boxShadow: 'md',
	transition: 'all 0.2s ease',
	bg: 'white',
};

const imageCss: any = {
	objectFit: 'cover',
	objectPosition: 'center center',
	height: '100%',
	width: '100%',
	transition: 'all 0.4s ease',
};

export default ModernProductCard;
// 