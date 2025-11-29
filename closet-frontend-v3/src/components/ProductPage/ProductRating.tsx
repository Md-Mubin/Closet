import React from 'react';
import { HStack, Text } from '@chakra-ui/react';
import StarRating from './tab-section/StarRating';

interface ProductRatingProps {
	rating: number;
	reviewCount: number;
}

const ProductRating: React.FC<ProductRatingProps> = ({ rating, reviewCount }) => {
	return (
		<HStack
			gap={2}
			mb={3}>
			<StarRating
				rating={rating}
				interactive={false}
				size='sm'
			/>
			<Text
				fontSize='sm'
				color='gray.600'
				fontWeight='500'>
				({rating?.toFixed(1)}) {reviewCount} review{reviewCount !== 1 ? 's' : ''}
			</Text>
		</HStack>
	);
};

export default ProductRating;
