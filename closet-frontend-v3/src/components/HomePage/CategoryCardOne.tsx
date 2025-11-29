import React from 'react';
import { Box, Image, Text } from '@chakra-ui/react';
import Link from 'next/link';

const CategoryCardOne = ({ category }: any) => (
	<Link href={`/category/${category?.slug}`}>
		<Box
			userSelect='none'
			display='flex'
			flexDirection='column'
			alignItems='center'
			justifyContent='center'
			cursor='pointer'
			transition='all 0.2s'
			_hover={{
				transform: 'scale(1.05)',
			}}>
			<Image
				src={category?.image}
				alt={category?.name}
				w={{ base: '50px', md: '60px' }}
				h={{ base: '50px', md: '60px' }}
				objectFit='contain'
				mb={{ base: 4, md: 5 }}
			/>
			<Text
				fontWeight='500'
				fontSize='xs'
				textAlign='center'
				lineHeight='1.2'>
				{category?.name}
			</Text>
		</Box>
	</Link>
);

export default CategoryCardOne;
