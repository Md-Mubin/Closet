'use client';
import React, { FC, useState } from 'react';
import PageLayout from '../Layout/PageLayout';
import { Flex, Grid, Box, Text, HStack } from '@chakra-ui/react';
import { ChevronDown } from 'lucide-react';
import ModernProductCard from '../reusable/ModernProductCard';
import AdditionalInfo from '../ProductPage/AdditionalInfo';
import { categoryStyles } from './categoryStyles';
import Link from 'next/link';
import { useGetAllQuery } from '@/store/services/commonApi';

type CategoryPageComponentProps = {
	singleCategoryData?: any;
	contents?: any;
	categoryProducts?: any[];
};

const CategoryPageComponent: FC<CategoryPageComponentProps> = ({
	singleCategoryData,
	contents,
	categoryProducts,
}) => {
	const [sortBy, setSortBy] = useState('-createdAt');

	const { data, isLoading, isFetching } = useGetAllQuery({
		path: 'user-api/products',
		limit: 999,
		sort: sortBy,
		filters: { collection: singleCategoryData?._id },
	});

	// Show loader when loading or fetching
	const showLoader = isLoading || isFetching;

	const categoryDisplayName = singleCategoryData?.name || 'All Products';
	console.log("-------------------------------",data)

	return (
		<PageLayout contents={contents}>
			{/* Premium full-page loading overlay - shows only when in loading state */}
			{showLoader && (
				<Box
					w="100vw"
					h="100vh"
					display="flex"
					alignItems="center"
					justifyContent="center"
					bg="white"
					zIndex={9999}
					position="fixed"
					inset={0}
					top={0}
					left={0}
					right={0}
					bottom={0}>
					<Box
						display="flex"
						alignItems="center"
						justifyContent="center"
						flexDirection="column"
						px={{ base: 4, md: 0 }}>
						<Box
							w={{ base: '200px', md: '250px', lg: '300px' }}
							h={{ base: '200px', md: '250px', lg: '300px' }}
							display="flex"
							alignItems="center"
							justifyContent="center">
							<img
								src="/newLoadingWithoutBg.gif"
								alt="Loading products"
								style={{
									width: '100%',
									height: '100%',
									objectFit: 'contain',
								}}
							/>
						</Box>
					</Box>
				</Box>
			)}
			<Box {...categoryStyles.pageContainer}>
				<Box {...categoryStyles.contentContainer}>
					{/* Breadcrumb */}
					<Box {...categoryStyles.breadcrumbContainer}>
						<HStack gap={2}>
							<Link href='/'>
								<Text {...categoryStyles.breadcrumbText}>Home</Text>
							</Link>
							<Text color='gray.400'>/</Text>
							<Link href='/categories'>
								<Text {...categoryStyles.breadcrumbText}>Categories</Text>
							</Link>
							<Text color='gray.400'>/</Text>
							<Text {...categoryStyles.breadcrumbCurrent}>{categoryDisplayName}</Text>
						</HStack>
					</Box>

					{/* Header */}
					<Box {...categoryStyles.headerContainer}>
						<Text {...categoryStyles.categoryTitle}>{categoryDisplayName}</Text>
						<Text {...categoryStyles.categorySubtitle}>
							Discover our curated collection of {categoryDisplayName} items
						</Text>

						{/* Sort and Filter Controls */}
						<Flex
							{...categoryStyles?.filterSortContainer}
							justify='space-between'
							align='center'
							wrap='wrap'
							gap={4}>
							<Box
								{...categoryStyles.resultsInfo}
								flex={1}>
								<Text {...categoryStyles.resultsText}>
									Showing{' '}
									<Text
										as='span'
										{...categoryStyles.resultCount}>
										{data?.totalDocs || 0}
									</Text>{' '}
									products
								</Text>
							</Box>

							{/* Sort Dropdown */}
							<Box {...categoryStyles.sortContainer}>
								<Flex
									align='center'
									gap={2}>
									<Text
										fontSize='sm'
										color='gray.600'>
										Sort by:
									</Text>
									<select
										value={sortBy}
										onChange={e => setSortBy(e.target.value)}
										style={{
											background: 'transparent',
											border: 'none',
											fontSize: '14px',
											fontWeight: '500',
											color: 'black',
											cursor: 'pointer',
										}}>
										<option value='-createdAt'>Latest</option>
										<option value='name'>Name: A-Z</option>
										<option value='-name'>Name: Z-A</option>
										<option value='-price'>Price High-Low</option>
										<option value='price'>Price Low-High</option>
										<option value='priority'>Featured First</option>
									</select>
									<ChevronDown
										size={16}
										color='gray.600'
									/>
								</Flex>
							</Box>
						</Flex>
					</Box>

					{/* Main Grid */}
					<Grid
						templateColumns={{ base: '1fr', lg: '1fr' }}
						gap={8}>
						<Box {...categoryStyles.productGridContainer}>
							<Grid {...categoryStyles.productGrid}>
								{data?.doc?.map((product: any, i: number) => (
									<ModernProductCard
										product={product}
										key={i}
									/>
								))}
							</Grid>

							{/* Empty State - only show when not loading */}
							{!showLoader && data?.totalDocs === 0 && (
								<Box {...categoryStyles.emptyState}>
									<Text {...categoryStyles.emptyStateTitle}>No products found</Text>
									<Text {...categoryStyles.emptyStateText}>
										Try adjusting your filters or search criteria
									</Text>
								</Box>
							)}
						</Box>
					</Grid>
				</Box>
			</Box>

			<AdditionalInfo />
		</PageLayout>
	);
};

export default CategoryPageComponent;
