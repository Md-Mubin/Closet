'use client';
import React from 'react';
import Link from 'next/link';
import { Box, Grid, Text, Image, Container } from '@chakra-ui/react';

// Type for props
type CategoryGridNewProps = {
	categoryData: {
		_id: string;
		name: string;
		image: string;
		description?: string;
		isFeatured?: boolean;
		slug: string;
	}[];
};

// Category Card Component
const CategoryCard = ({
	category,
}: {
	category: { _id: string; name: string; image: string; description?: string; slug: string };
}) => (
	<Link href={`/category/${category.slug}`}>
		<Box
			display='flex'
			flexDirection='column'
			alignItems='center'
			justifyContent='center'
			bg='gray.50'
			border='1px dashed'
			borderColor='gray.300'
			borderRadius='md'
			p={4}
			h='200px'
			cursor='pointer'
			transition='all 0.2s'
			_hover={{
				bg: 'gray.100',
				transform: 'translateY(-2px)',
				shadow: 'sm',
			}}>
			<Box
				w='80px'
				h='80px'
				mb={6}
				display='flex'
				alignItems='center'
				justifyContent='center'
				borderRadius='full'
				bg='white'
				boxShadow='sm'>
				<Image
					src={category.image}
					alt={category.name}
					w='40px'
					h='40px'
					objectFit='contain'
				/>
			</Box>
			<Text
				fontWeight='bold'
				fontSize='sm'
				textAlign='center'>
				{category.name}
			</Text>
		</Box>
	</Link>
);

// Dynamic Category Grid Component
const CategoryGridNew: React.FC<CategoryGridNewProps> = ({ categoryData }) => {
	// Optional: filter featured categories (like your first file)
	const featuredCategories = categoryData?.filter(cat => cat.isFeatured) || categoryData;

	return (
		<Container
			px={{ base: 4, md: 7, lg: '92px', '2xl': 20 }}
			py={16}
			pb={{ base: 4, md: 16 }}>
			<Box
				textAlign='center'
				mb={12}>
				<Text
					fontSize={{ base: '2xl', md: '3xl' }}
					fontWeight='500'
					color='gray.900'
					letterSpacing='wider'
					mb={4}>
					SHOP BY CATEGORY
				</Text>
				<Text
					fontSize='sm'
					color='gray.600'
					maxW='500px'
					letterSpacing='.5px'
					mx='auto'
					lineHeight='1.6'>
					Discover our curated collections designed for every style and occasion
				</Text>
			</Box>

			<Grid
				templateColumns={{
					base: 'repeat(2, 1fr)',
					md: 'repeat(3, 1fr)',
				}}
				gap={{ base: 2, md: 4 }}
				role='group'>
				{featuredCategories?.slice(0, 6).map(category => (
					<CategoryCard
						key={category._id}
						category={category}
					/>
				))}
			</Grid>
		</Container>
	);
};

export default CategoryGridNew;
