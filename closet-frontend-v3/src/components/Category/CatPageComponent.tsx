'use client';
import React, { FC, useMemo, useState } from 'react';
import PageLayout from '../Layout/PageLayout';
import {
	Flex,
	Grid,
	Box,
	Text,
	HStack,
	Button,
	Portal,
	Drawer,
	IconButton,
} from '@chakra-ui/react';
import { ChevronDown, SlidersHorizontal } from 'lucide-react';
import ModernProductCard from '../reusable/ModernProductCard';
import AdditionalInfo from '../ProductPage/AdditionalInfo';
import { categoryStyles } from './categoryStyles';
import Link from 'next/link';
import { useGetAllQuery } from '@/store/services/commonApi';
import CategoryFilterSection from './CategoryFilterSection';

type CategoryPageComponentProps = {
	singleCategoryData?: any;
	categoryProducts?: any[];
	contents?: any;
};

const CatPageComponent: FC<CategoryPageComponentProps> = ({
	singleCategoryData,
	categoryProducts = [],
	contents,
}) => {
	const [sortBy, setSortBy] = useState(['-createdAt']);
	const [colors, setColors] = useState<string[]>([]);
	const [sizes, setSizes] = useState<string[]>([]);
	const [subCategories, setSubCategories] = useState<string[]>([]);
	const [startPrice, setStartPrice] = useState<number>(0);
	const [endPrice, setEndPrice] = useState<number>(10000);

	// Sort options collection

	const { data: categoryData, isLoading: isCategoryDataLoading } = useGetAllQuery(
		{
			path: 'user-api/categories',
			limit: 99,
			filter: {
				parentCategory_in: singleCategoryData?._id,
			},
		},
		{ skip: !singleCategoryData?._id }
	);

	// Build category filter logic
	const getCategoryFilter = () => {
		// If subcategories are selected, use only those
		if (subCategories?.length > 0) {
			return subCategories.join(',');
		}

		// Start with the single category ID
		const categoryIds = [singleCategoryData?._id];

		// Add child categories if they exist and belong to this parent category
		if (categoryData && categoryData?.totalDocs > 0 && categoryData?.doc?.length > 0) {
			const childCategoryIds = categoryData.doc
				.filter((cat: any) => cat.parentCategory?._id === singleCategoryData?._id)
				.map((cat: any) => cat._id);
			categoryIds.push(...childCategoryIds);
		}

		return categoryIds.filter(Boolean).join(',');
	};

	const { data, isLoading, isFetching } = useGetAllQuery(
		{
			path: 'user-api/products',
			limit: 999,
			sort: sortBy[0],
			filters: {
				category_in: getCategoryFilter(),
				colors_in: colors?.join(','),
				sizes: sizes?.join(','),
				price_btwn: `${startPrice}_${endPrice}`,
			},
		},
		{
			skip: !categoryData,
		}
	);

	// Show loader from the beginning until data arrives
	// Show if: category data is loading, products are loading, or no data exists yet
	const showLoader = isCategoryDataLoading || isLoading || isFetching || (!data?.doc && !isLoading);

	const [isDrawerOpen, setIsDrawerOpen] = useState(false);

	const categoryName = singleCategoryData?.name?.toUpperCase() || 'ALL PRODUCTS';
	const categoryDisplayName =
		singleCategoryData?.name
			?.split('-')
			.map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
			.join(' ') || 'All Products';

	return (
		<PageLayout contents={contents}>
			{/* Premium full-page loading overlay - shows from beginning until data arrives */}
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
						<Text {...categoryStyles.categoryTitle}>{categoryName}</Text>
						<Text {...categoryStyles.categorySubtitle}>
							Discover our curated collection of{' '}
							{categoryDisplayName ? categoryDisplayName : 'items'}
						</Text>

						{/* Sort and Filter Controls */}
						<Flex
							{...categoryStyles?.filterSortContainer}
							justify='space-between'
							align='center'
							wrap='wrap'
							gap={4}>
							{/* Results Count */}
							<Box
								{...categoryStyles.resultsInfo}
								flex={1}>
								<Text {...categoryStyles.resultsText}>
									Showing{' '}
									<Text
										as='span'
										{...categoryStyles.resultCount}>
										{data?.totalDocs || '--'}
									</Text>{' '}
									products
								</Text>
							</Box>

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
										onChange={(e: any) => setSortBy(e.target.value)}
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
						templateColumns={{ base: '1fr', lg: '1fr 4fr' }}
						gap={8}>
						{/* Sidebar Filters - Hidden on Mobile */}
						<Box
							{...categoryStyles.filterSidebar}
							display={{ base: 'none', lg: 'block' }}>
							<CategoryFilterSection
								categories={[]}
								colors={colors}
								sizes={sizes}
								setColors={setColors}
								setSizes={setSizes}
								id={singleCategoryData?._id}
								setSubCategories={setSubCategories}
								selectedSubCategories={subCategories}
								priceRanges={[]}
								startPrice={startPrice}
								endPrice={endPrice}
								setStartPrice={setStartPrice}
								setEndPrice={setEndPrice}
							/>
						</Box>

						{/* Product Grid */}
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

					{/* Mobile Filter Drawer */}
					<Drawer.Root
						open={isDrawerOpen}
						onOpenChange={e => setIsDrawerOpen(e.open)}
						placement='bottom'
						size='full'>
						<Portal>
							<Drawer.Backdrop />
							<Drawer.Positioner>
								<Drawer.Content
									roundedTop='xl'
									maxH='90vh'>
									<Drawer.Header
										borderBottomWidth='1px'
										borderColor='gray.200'>
										<Drawer.Title>Filters</Drawer.Title>
										<Drawer.CloseTrigger />
									</Drawer.Header>
									<Drawer.Body overflowY='auto'>
										<CategoryFilterSection
											categories={[]}
											colors={colors}
											sizes={sizes}
											setColors={setColors}
											setSizes={setSizes}
											id={singleCategoryData?._id}
											setSubCategories={setSubCategories}
											selectedSubCategories={subCategories}
											priceRanges={[]}
											startPrice={startPrice}
											endPrice={endPrice}
											setStartPrice={setStartPrice}
											setEndPrice={setEndPrice}
										/>
									</Drawer.Body>
									<Drawer.Footer
										borderTopWidth='1px'
										borderColor='gray.200'>
										<Button
											width='full'
											colorScheme='black'
											bg='black'
											color='white'
											_hover={{ bg: 'gray.800' }}
											onClick={() => setIsDrawerOpen(false)}>
											Apply Filters
										</Button>
									</Drawer.Footer>
								</Drawer.Content>
							</Drawer.Positioner>
						</Portal>
					</Drawer.Root>

					{/* Floating Filter Button - Mobile Only */}
					<IconButton
						display={{ base: 'flex', lg: 'none' }}
						position='fixed'
						bottom='6'
						right='6'
						size='lg'
						colorScheme='black'
						bg='black'
						color='white'
						rounded='full'
						shadow='lg'
						zIndex='1000'
						onClick={() => setIsDrawerOpen(true)}
						aria-label='Open filters'>
						<SlidersHorizontal size={20} />
					</IconButton>
				</Box>
			</Box>

			<AdditionalInfo />
		</PageLayout>
	);
};

// Strict, consistent styling to avoid native browser quirks
const selectStyle: React.CSSProperties = {
	width: '100%',
	background: 'white', // force white bg to avoid theme bleed
	color: '#111111', // stable text color (prevents “green/black”)
	// border: '1px solid #E2E8F0',     // gray.200
	borderRadius: 9999, // pill inside pill; keeps it neat
	padding: '8px 34px 8px 12px', // right padding leaves room for chevron
	fontSize: '14px',
	fontWeight: 500,
	outline: 'none',
	// remove native arrows and styling
	appearance: 'none',
	WebkitAppearance: 'none',
	MozAppearance: 'none',
};

const optionStyle: React.CSSProperties = {
	color: '#111111',
	background: '#FFFFFF',
};

export default CatPageComponent;
