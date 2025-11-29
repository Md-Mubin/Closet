'use client';
import React, { FC } from 'react';
import { Box, Text, Image, VStack } from '@chakra-ui/react';
import Link from 'next/link';
import { categoriesPageStyles } from './categoriesPageStyles';
import { useGetAllQuery } from '@/store/services/commonApi';

interface CategoryCardProps {
	category: any;
}

const CategoryCard: FC<CategoryCardProps> = ({ category }) => {
	const { data } = useGetAllQuery({
		path: 'user-api/products',
		filters: { category: category?._id },
		limit: 1,
	});
	return (
		<Link href={`/category/${category?.slug || category?._id}`}>
			<Box
				{...categoriesPageStyles.categoryCard}
				role='group'>
				{/* Category Image */}
				<Box {...categoriesPageStyles.categoryImageContainer}>
					<Image
						src={category?.image}
						alt={category?.name}
						{...categoriesPageStyles?.categoryImage}
						_groupHover={{
							transform: 'scale(1.05)',
						}}
					/>
					<Box
						{...categoriesPageStyles?.categoryImageOverlay}
						_groupHover={{
							opacity: 1,
						}}
					/>
				</Box>

				{/* Category Content */}
				<VStack
					{...categoriesPageStyles?.categoryContent}
					alignItems='stretch'>
					<Text {...categoriesPageStyles?.categoryName}>{category?.name}</Text>

					{data && (
						<Text {...categoriesPageStyles?.categoryStats}>
							{data?.totalDocs} {data?.totalDocs === 1 ? 'item' : 'items'}
						</Text>
					)}
				</VStack>
			</Box>
		</Link>
	);
};

export default CategoryCard;
