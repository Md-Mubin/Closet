import React from 'react';
import { Box, Image, Text } from '@chakra-ui/react';
import Link from 'next/link';

const CategoryCardTwo = ({ category }: any) => {
	return (
		<Link
			href={`/category/${category?.slug}`}
			style={{ textDecoration: 'none', flexShrink: 0 }}>
			<Box
				minW={{ base: '160px', sm: '180px', md: '220px' }}
				maxW={{ base: '160px', sm: '180px', md: '220px' }}
				bg='white'
				borderRadius='none'
				overflow='hidden'
				border='1px solid'
				borderColor='gray.200'
				cursor='pointer'
				transition='all 0.3s ease'>
				{/* Image Container */}
				<Box
					position='relative'
					overflow='hidden'
					h={{ base: '200px', md: '240px' }}>
					<Image
						src={category?.image}
						alt={category?.name}
						w='100%'
						h='100%'
						objectFit='cover'
						transition='transform 0.3s ease'
						_hover={{ transform: 'scale(1.05)' }}
					/>
				</Box>

				{/* Category Name */}
				<Box
					px={{ base: 3, md: 4 }}
					py={2}
					bg='white'>
					<Text
						fontWeight='600'
						fontSize={{ base: 'sm', md: '16px' }}
						textAlign='center'
						color='gray.900'
						textTransform='uppercase'
						lineClamp={1}>
						{category?.name}
					</Text>
				</Box>
			</Box>
		</Link>
	);
};

export default CategoryCardTwo;
