'use client';
import React, { FC, useState, Suspense } from 'react';
import PageLayout from '../Layout/PageLayout';
import { Flex, Grid, Box, Text, HStack, Input } from '@chakra-ui/react';
import ModernProductCard from '../reusable/ModernProductCard';
import AdditionalInfo from '../ProductPage/AdditionalInfo';
import { categoryStyles } from './categoryStyles';
import Link from 'next/link';
import { useGetAllQuery } from '@/store/services/commonApi';
import { LuSearch } from 'react-icons/lu';
import { useSearchParams } from 'next/navigation';

type CategoryPageComponentProps = {
	query?: string;
	contents?: any;
};

const SearchPageContent: FC<CategoryPageComponentProps> = ({ contents }) => {
	const searchParams = useSearchParams();
	const query = searchParams.get('query');
	const [search, setSearch] = useState(query);
	const { data, isFetching } = useGetAllQuery(
		{
			path: 'user-api/products',
			limit: 999,
			search: search,
		},
		{ skip: !search }
	);

	return (
		<PageLayout contents={contents}>
			<Box {...categoryStyles.pageContainer}>
				<Box {...categoryStyles.contentContainer}>
					{/* Breadcrumb */}
					<Box {...categoryStyles.breadcrumbContainer}>
						<HStack gap={2}>
							<Link href='/'>
								<Text {...categoryStyles.breadcrumbText}>Home</Text>
							</Link>
							<Text color='gray.400'>/</Text>
							<Text {...categoryStyles.breadcrumbCurrent}>Search</Text>
						</HStack>
					</Box>

					{/* Header */}
					<Box {...categoryStyles.headerContainer}>
						{/* Sort and Filter Controls */}
						<Flex
							{...categoryStyles?.filterSortContainer}
							justify='space-between'
							align='center'
							wrap='wrap'
							gap={4}>
							<Flex>
								<Box
									position='relative'
									flex='1'
									maxW='full'>
									<Input
										value={search || ''}
										onChange={e => setSearch(e.target.value)}
										type='text'
										placeholder='Search products...'
										bg='gray.50'
										size='md'
										w='100%'
										pr='40px'
										borderRadius='none'
										border='1px solid'
										borderColor='gray.300'
										_focus={{
											borderColor: 'black',
											boxShadow: 'none',
										}}
									/>
									<Box
										position='absolute'
										right={3}
										top='50%'
										transform='translateY(-50%)'
										cursor='pointer'>
										<LuSearch
											color='gray'
											size={18}
										/>
									</Box>
								</Box>
							</Flex>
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

							{isFetching ? (
								<Box {...categoryStyles.emptyState}>
									<Text {...categoryStyles.emptyStateTitle}>Loading Products...</Text>
									<Text {...categoryStyles.emptyStateText}>
										Please wait while we fetch the product data for you.
									</Text>
								</Box>
							) : (
								data?.totalDocs === 0 && (
									<Box {...categoryStyles.emptyState}>
										<Text {...categoryStyles.emptyStateTitle}>No products found</Text>
										<Text {...categoryStyles.emptyStateText}>
											Try adjusting your search criteria
										</Text>
									</Box>
								)
							)}
						</Box>
					</Grid>
				</Box>
			</Box>

			<AdditionalInfo />
		</PageLayout>
	);
};

const SearchPageComponent = ({ contents }: any) => {
	return (
		<Suspense
			fallback={
				<PageLayout contents={contents}>
					<Box p={8}>
						<Text>Loading search...</Text>
					</Box>
				</PageLayout>
			}>
			<SearchPageContent contents={contents} />
		</Suspense>
	);
};

export default SearchPageComponent;
