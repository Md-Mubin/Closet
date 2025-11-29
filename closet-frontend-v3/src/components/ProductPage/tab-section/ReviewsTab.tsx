import { Box, Text, HStack, VStack, Flex } from '@chakra-ui/react';
import { FC, useState, useEffect } from 'react';
import { ReviewType, UserType } from './types';
import { tabSectionStyles } from './styles';
import StarRating from './StarRating';
import ReviewCard from './ReviewCard';
import ReviewForm from './ReviewForm';
import { useGetAllQuery } from '@/store/services/commonApi';

type ReviewsTabProps = {
	productId: string;
	user?: UserType;
	product: any;
};

const ReviewsTab: FC<ReviewsTabProps> = ({ productId, user, product }) => {
	const { data, isFetching } = useGetAllQuery({
		path: `/user-api/reviews?product=${productId}`,
		limit: 16,
		sort: '-createdAt',
		extra: true
	});

	const averageRating = product?.rating;

	return (
		<Flex
			direction={{ base: 'column', lg: 'row' }}
			gap={8}>
			{/* Reviews List */}
			<Box flex={1}>
				<HStack
					justify='space-between'
					mb={6}>
					<Text {...tabSectionStyles.sectionTitle}>Customer Reviews</Text>
					<HStack>
						<StarRating
							rating={Number(averageRating)}
							size='sm'
						/>
						<Text
							fontSize='sm'
							color='gray.600'>
							({data?.totalDocs} review{data?.totalDocs !== 1 ? 's' : ''})
						</Text>
					</HStack>
				</HStack>

				{isFetching ? (
					<Text {...tabSectionStyles.emptyState}>Loading Reviews...</Text>
				) : data?.totalDocs === 0 ? (
					<Text {...tabSectionStyles.emptyState}>
						No reviews yet. Be the first to review this product!
					</Text>
				) : (
					<VStack
						gap={4}
						align='stretch'>
						{data?.doc?.map((review: any) => (
							<ReviewCard
								key={review._id}
								review={review}
							/>
						))}
					</VStack>
				)}
			</Box>

			{/* Review Form */}
			<ReviewForm
				user={user}
				productId={productId}
				onSubmitSuccess={() => { }}
			/>
		</Flex>
	);
};

export default ReviewsTab;
