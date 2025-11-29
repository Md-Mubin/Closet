'use client';
import React, { useState } from 'react';
import PageLayout from '../Layout/PageLayout';
import { Box, Text, HStack, Flex, Grid } from '@chakra-ui/react';
import { ChevronDown } from 'lucide-react';
import CategoryCard from './CategoryCard';
import { categoriesPageStyles } from './categoriesPageStyles';
import { useGetAllQuery } from '@/store/services/commonApi';
import Link from 'next/link';

const CategoriesPageComponent = ({ contents }: any) => {
	const [sort, setSort] = useState('-createdAt');
	const { data: allCategory, isLoading } = useGetAllQuery({
		path: '/user-api/categories',
		limit: 999,
		sort: sort,
		filters: {
			isActive: true,
		},
	});

	return (
		<PageLayout contents={contents}>
			{/* Premium full-page loading overlay */}
			{isLoading && (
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
								alt="Loading categories"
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
			<Box {...categoriesPageStyles.pageContainer}>
				<Box {...categoriesPageStyles.contentContainer}>
					{/* Breadcrumb Navigation */}
					<Box {...categoriesPageStyles.breadcrumbContainer}>
						<HStack gap={2}>
							<Link href='/'>
								<Text {...categoriesPageStyles.breadcrumbText}>Home</Text>
							</Link>

							<Text color='gray.400'>/</Text>
							<Text {...categoriesPageStyles.breadcrumbCurrent}>Categories</Text>
						</HStack>
					</Box>

					{/* Header Section */}
					<Box {...categoriesPageStyles.headerContainer}>
						<Text {...categoriesPageStyles.pageTitle}>All Categories</Text>
						<Text {...categoriesPageStyles.pageSubtitle}>
							{`Explore our complete collection of carefully curated categories. Find exactly what
							you're looking for from our diverse range of premium products.`}
						</Text>
					</Box>

					{/* Controls Section */}
					<Flex {...categoriesPageStyles.controlsContainer}>
						{/* Results Count */}
						<Text {...categoriesPageStyles.resultsInfo}>
							Showing{' '}
							<Text
								as='span'
								{...categoriesPageStyles.resultCount}>
								{allCategory?.totalDocs}
							</Text>{' '}
							categories
						</Text>

						<Flex
							gap={4}
							alignItems='center'>
							{/* Sort Dropdown */}
							<Box {...categoriesPageStyles.sortContainer}>
								<Flex
									align='center'
									gap={2}>
									<Text
										fontSize='sm'
										color='gray.600'>
										Sort by:
									</Text>
									<select
										value={sort}
										onChange={e => setSort(e.target.value)}
										style={categoriesPageStyles.sort}>
										<option value='-createdAt'>Latest</option>
										<option value='name'>Name: A-Z</option>
										<option value='-name'>Name: Z-A</option>
										<option value='priority'>Featured First</option>
									</select>
									<ChevronDown
										size={16}
										color='gray.600'
									/>
								</Flex>
							</Box>
						</Flex>
					</Flex>

					{/* Categories Grid */}

					<Grid {...categoriesPageStyles.categoriesGrid}>
						{allCategory?.doc?.map((category: any) => (
							<CategoryCard
								key={category._id}
								category={category}
							/>
						))}
					</Grid>

					{/* Empty State - only show when not loading */}
					{!isLoading && allCategory?.totalDocs === 0 && (
						<Box {...categoriesPageStyles.emptyState}>
							<Text {...categoriesPageStyles.emptyStateTitle}>No categories found</Text>
							<Text {...categoriesPageStyles.emptyStateText}>
								Please try again later or contact support if this issue persists.
							</Text>
						</Box>
					)}
				</Box>
			</Box>
		</PageLayout>
	);
};

export default CategoriesPageComponent;
