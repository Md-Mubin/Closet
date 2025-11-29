import React, { useState, useEffect, useRef } from 'react';
import {
	Box,
	Input,
	VStack,
	Text,
	Image,
	Spinner,
	Flex,
	Center,
	InputProps,
} from '@chakra-ui/react';
import { LuSearch } from 'react-icons/lu';
import NextLink from 'next/link';
import { useGetAllQuery } from '@/store/services/commonApi';
import { useRouter } from 'next/navigation';

interface Product {
	_id: string;
	name: string;
	images: string[];
	price: number;
	salePrice?: number;
	category?: {
		name: string;
	};
}

interface SearchDropdownProps {
	placeholder?: string;
	maxResults?: number;
}

const SearchDropdown: React.FC<SearchDropdownProps> = ({
	placeholder = 'Search products...',
	maxResults = 5,
}) => {
	const [searchValue, setSearchValue] = useState('');
	const [isOpen, setIsOpen] = useState(false);
	const [debouncedSearch, setDebouncedSearch] = useState('');
	const dropdownRef = useRef<HTMLDivElement>(null);
	const router = useRouter();

	// Debounce search input
	useEffect(() => {
		const timer = setTimeout(() => {
			setDebouncedSearch(searchValue);
		}, 300);

		return () => clearTimeout(timer);
	}, [searchValue]);

	// API call with debounced search
	const {
		data: searchResults,
		isLoading,
		isFetching,
	} = useGetAllQuery(
		{
			path: '/user-api/products',
			search: debouncedSearch,
			limit: maxResults + 1, // Get one extra to check if there are more results
		},
		{
			skip: !debouncedSearch || debouncedSearch.length < 2,
		}
	);

	// Close dropdown when clicking outside
	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
				setIsOpen(false);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, []);

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;
		setSearchValue(value);
		setIsOpen(value.length >= 2);
	};

	const handleSearchSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (searchValue.trim()) {
			router.push(`/search?query=${encodeURIComponent(searchValue.trim())}`);
			setIsOpen(false);
		}
	};

	const handleViewMore = () => {
		if (searchValue.trim()) {
			router.push(`/search?query=${encodeURIComponent(searchValue.trim())}`);
			setIsOpen(false);
		}
	};

	const handleProductClick = () => {
		setIsOpen(false);
		setSearchValue('');
	};

	const products = searchResults?.doc || [];
	const hasMoreResults = searchResults?.docsInPage > maxResults;
	const displayProducts = hasMoreResults ? products.slice(0, maxResults) : products;

	return (
		<Center
			position='relative'
			ref={dropdownRef}>
			<form onSubmit={handleSearchSubmit}>
				<Flex
					align='center'
					position='relative'
					w='400px'>
					<Input
						placeholder='Search products...'
						{...inputCss}
						value={searchValue}
						onChange={handleInputChange}
						onFocus={() => searchValue.length >= 2 && setIsOpen(true)}
					/>
					<Flex
						align='center'
						position='absolute'
						right={3}
						top='50%'
						transform='translateY(-50%)'
						cursor='pointer'>
						<LuSearch
							color='gray'
							size={18}
						/>
					</Flex>
				</Flex>
			</form>

			{/* Search Results Dropdown */}
			{isOpen && (
				<Box {...ddContainerCss}>
					{isLoading || isFetching ? (
						<Center py={4}>
							<Spinner
								size='sm'
								mr={2}
							/>
							<Text fontSize='sm'>Searching...</Text>
						</Center>
					) : searchResults?.docsInPage > 0 ? (
						<VStack align='stretch'>
							{displayProducts.map((product: any) => (
								<NextLink
									key={product._id}
									href={`/product/${product?.slug}`}
									onClick={handleProductClick}>
									<Flex {...prodContainerCss}>
										{product?.image && (
											<Image
												src={product?.image}
												alt={product?.name}
												boxSize='40px'
												objectFit='cover'
												borderRadius='none'
												flexShrink={0}
											/>
										)}
										<Box flex={1}>
											<Text
												fontSize='sm'
												fontWeight='medium'
												color='gray.900'>
												{product?.name}
											</Text>
											{product?.category?.name && (
												<Text
													fontSize='xs'
													color='gray.500'
													lineClamp={1}>
													in {product?.category?.name}
												</Text>
											)}
										</Box>
										<VStack align='end'>
											{product?.salePrice ? (
												<>
													<Text
														fontSize='sm'
														fontWeight='bold'
														color='red.500'>
														৳{product?.salePrice}
													</Text>
													<Text
														fontSize='xs'
														color='gray.400'
														textDecoration='line-through'>
														৳{product?.price}
													</Text>
												</>
											) : (
												<Text
													fontSize='sm'
													color='gray.900'>
													৳{product?.price?.toLocaleString()}
												</Text>
											)}
										</VStack>
									</Flex>
								</NextLink>
							))}

							{/* View More Button */}
							{hasMoreResults && (
								<Box
									p={3}
									textAlign='center'
									borderTop='1px solid'
									borderColor='gray.100'
									cursor='pointer'
									onClick={handleViewMore}
									_hover={{ bg: 'gray.50' }}>
									<Text
										fontSize='sm'
										fontWeight='medium'>
										View More Results
									</Text>
								</Box>
							)}
						</VStack>
					) : debouncedSearch.length >= 2 ? (
						<Box
							p={4}
							textAlign='center'>
							<Text
								fontSize='sm'
								color='gray.500'>
								No products found for "{debouncedSearch}"
							</Text>
						</Box>
					) : null}
				</Box>
			)}
		</Center>
	);
};

const inputCss: InputProps = {
	placeholder: 'Search products...',
	bg: 'gray.50',
	size: 'md',
	w: '100%',
	pr: '40px',
	borderRadius: 'none',
	border: '1px solid',
	borderColor: 'gray.300',

	_focus: {
		borderColor: 'black',
		boxShadow: 'none',
	},
};

const ddContainerCss = {
	position: 'absolute',
	top: '100%',
	left: 0,
	right: 0,
	bg: 'white',
	borderRadius: 'none',
	boxShadow: 'lg',
	border: '1px solid',
	borderColor: 'gray.200',
	zIndex: 1000,
	mt: 1,
	maxH: '400px',
	maxW: '400px',
	overflowY: 'auto',
	mx: 'auto',
};

const prodContainerCss: any = {
	p: 3,
	gap: 3,
	_hover: {
		bg: 'gray.50',
	},
	cursor: 'pointer',
	borderBottom: '1px solid',
	borderColor: 'gray.100',
	_last: { borderBottom: 'none' },
};

export default SearchDropdown;
