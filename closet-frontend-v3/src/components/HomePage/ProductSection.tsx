'use client';
import { Box, Flex, Grid, Text, Button, Center } from '@chakra-ui/react';
import React, { useEffect, useRef, useState } from 'react';
import ModernProductCard from '../reusable/ModernProductCard';
import SectionHeader2 from '../reusable/SectionHeader2';
import CustomContainer from '../reusable/Container';
import { DetailedProduct } from '../data/productData';
import Link from 'next/link';

interface ProductSectionProps {
	title: string;
	products: DetailedProduct[];
	viewAllLink?: string;
	layout?: 'carousel' | 'grid';
	subtitle?: string;
}

const ProductSection: React.FC<ProductSectionProps> = ({
	title,
	products,
	viewAllLink,
	layout = 'grid',
	subtitle,
}) => {
	const visibleProducts = products;

	const sliderRef = useRef<HTMLDivElement>(null);
	const [index, setIndex] = useState(0);

	useEffect(() => {
		if (layout === 'carousel') {
			const interval = setInterval(() => {
				setIndex(prev => (prev + 1) % visibleProducts.length);
			}, 3000); // every 3 seconds -> next card

			return () => clearInterval(interval);
		}
	}, [products?.length, layout]);

	useEffect(() => {
		if (layout === 'carousel' && sliderRef.current) {
			const cardWidth = sliderRef.current.firstElementChild?.clientWidth || 0;
			const gap = 16; // Chakra gap={6} => 24px
			sliderRef.current.style.transform = `translateX(-${index * (cardWidth + gap)}px)`;
			sliderRef.current.style.transition = 'transform 0.6s ease-in-out';
		}
	}, [index, layout]);

	if (layout === 'grid') {
		return (
			<CustomContainer py={{ base: 6, md: 12 }}>
				{/* Section Header */}
				<Flex
					justify='center'
					align='center'
					textAlign={{ base: 'center', md: 'center' }}
					mb={{ base: 4, md: 6 }}
					direction={{ base: 'column', md: 'row' }}
					gap={4}>
					<Box>
						<Text
							textAlign={{ base: 'center', md: 'left' }}
							fontSize={{ base: '2xl', md: '4xl' }}
							fontWeight='600'
							color='black'
							mb={{ base: 0, md: 0 }}>
							{title}
						</Text>
						{/* {subtitle && (
							<Text
								textAlign={{ base: 'center', md: 'left' }}
								fontSize='sm'
								letterSpacing='.5px'
								color='gray.600'>
								{subtitle}
							</Text>
						)} */}
					</Box>
				</Flex>

				{/* Product Grid */}
				<Grid
					templateColumns={{
						base: 'repeat(2, 1fr)',
						md: 'repeat(3, 1fr)',
						lg: 'repeat(4, 1fr)',
					}}
					gap={1}>
					{products?.map((product: any, idx) => (
						<ModernProductCard
							key={`${product._id}-${idx}`}
							product={product}
						/>
					))}
				</Grid>

				<Center mt={8}>
					{viewAllLink && (
						<Link href={viewAllLink}>
							<Button
								variant='outline'
								borderColor='black'
								color='black'
								size={{ base: 'sm', md: 'md' }}
								px={6}
								fontWeight='500'
								fontSize='16px'
								letterSpacing='1px'
								borderRadius='none'
								_hover={{
									bg: 'black',
									color: 'white',
								}}>
								VIEW ALL
							</Button>
						</Link>
					)}
				</Center>
			</CustomContainer>
		);
	}

	// Carousel layout (original)
	return (
		<CustomContainer pb={{ base: 4, md: 10 }}>
			<SectionHeader2 title={title} />
			<Box
				overflow='hidden'
				w='100%'>
				<Flex
					ref={sliderRef}
					as='ul'
					listStyleType='none'
					gap={4}>
					{products?.map((product, idx) => (
						<Box
							as='li'
							key={idx}
							flex='0 0 auto'
							w='280px' // Fixed width for consistency
							minH='480px' // Fixed height for consistency
						>
							<ModernProductCard product={product} />
						</Box>
					))}
				</Flex>
			</Box>
		</CustomContainer>
	);
};

export default ProductSection;
