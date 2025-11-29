import React from 'react';
import { Box, Center, Text, TextProps } from '@chakra-ui/react';
import { useGetAllQuery } from '@/store/services/commonApi';
import CustomContainer from '../reusable/Container';
import { keyframes } from '@emotion/react';
import Link from 'next/link';
import HoverMenuItem from './HoverMenuItem';

const CategoryNavbar = () => {
	const { data: categoriesItems } = useGetAllQuery({
		path: '/user-api/categories',
		// limit: 8,
		sort: 'priority',
		filters: {
			isActive: true,
			displayInMenu: true,
		},
	});

	const sortedData = [...(categoriesItems?.doc ?? [])];
	// console.log(categoriesItems)

	//  Added: Separate parent & child categories based on presence of parentCategory
	//    Parents = items WITHOUT parentCategory
	//    Children = items WITH parentCategory
	const parentCategories = sortedData.filter(item => !item?.parentCategory);
	const subCategories = sortedData.filter(item => !!item?.parentCategory);

	// Get first 10 categories for the CATEGORIES dropdown
	const categoriesForDropdown = sortedData.slice(0, 10);

	const flash = keyframes`
  0%, 100% { 
    color: #FF0000;        
    transform: scale(1); 
    text-shadow: 0 0 4px rgba(255, 0, 0, 0.8);
  }
  50% { 
    color: #FFD700;        
    transform: scale(1.3); 
    text-shadow: 0 0 8px rgba(255, 215, 0, 1);
  }
`;

	return (
		<Box {...catContainerCss}>
			<CustomContainer
				px={0}
				pt={0}>
				<Center
					gap={8}
					px={{ base: 4, md: 7, lg: 15, '2xl': 20 }}>
					<CatItem href='/'>HOME</CatItem>

					{/* CATEGORIES with dropdown showing first 10 categories */}
					<HoverMenuItem
						href='/categories'
						dropdownItems={categoriesForDropdown}>
						CATEGORIES
					</HoverMenuItem>

					{parentCategories?.map((parent, idx) => {
						// Check if this parent has any subcategories
						const hasSubCategories =
							subCategories.filter(child => child?.parentCategory?._id === parent?._id).length > 0;

						// Get subcategories for this parent
						const parentSubCategories = subCategories.filter(
							child => child?.parentCategory?._id === parent?._id
						);

						return (
							<HoverMenuItem
								key={parent?._id}
								href={`/category/${parent?.slug || parent?._id}`}
								dropdownItems={hasSubCategories ? parentSubCategories : []}>
								{parent?.name}
							</HoverMenuItem>
						);
					})}

					<CatItem
						href='/collection/sale'
						color='red.500'
						_hover={{ color: 'red.600' }}
						animation={`${flash} 0.8s infinite`}>
						SALE
					</CatItem>
				</Center>
			</CustomContainer>
		</Box>
	);
};

const catContainerCss: any = {
	display: { base: 'none', lg: 'block' },
	borderBottom: '1px solid',
	borderColor: 'gray.200',
	py: 2,
};

const CatItem = ({ children, href, ...props }: TextProps & { children: any; href: string }) => (
	<Link href={href}>
		<Text
			fontWeight='300'
			color='black'
			fontSize='xs'
			fontFamily={'"Zalando Sans Expanded", sans-serif'}
			textTransform='uppercase'
			letterSpacing='.5px'
			_hover={{ color: 'gray.600' }}
			transition='color 0.2s'
			cursor='pointer'
			{...props}>
			{children}
		</Text>
	</Link>
);

export default CategoryNavbar;
