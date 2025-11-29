import React, { useState, ReactNode } from 'react';
import { Box, Text, TextProps } from '@chakra-ui/react';
import Link from 'next/link';

interface HoverMenuItemProps extends TextProps {
	children: ReactNode;
	href: string;
	dropdownItems?: Array<{
		_id: string;
		name: string;
		slug?: string;
	}>;
}

const HoverMenuItem = ({ children, href, dropdownItems = [], ...props }: HoverMenuItemProps) => {
	const [isHovered, setIsHovered] = useState(false);
	const hasDropdown = dropdownItems.length > 0;

	return (
		<Box
			position='relative'
			onMouseEnter={() => hasDropdown && setIsHovered(true)}
			onMouseLeave={() => setIsHovered(false)}>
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

			{/* Only render dropdown if there are items */}
			{hasDropdown && (
				<>
					{/* Hover buffer strip between parent and dropdown to prevent flicker */}
					<Box
						position='absolute'
						top='100%'
						left={0}
						width='100%'
						height='10px'
						bg='transparent'
						zIndex={98}
						display={isHovered ? 'block' : 'none'}
					/>

					{/* Dropdown: centered under the parent item */}
					<Box
						position='absolute'
						top='calc(100% + 9px)'
						left='50%'
						transform='translateX(-50%)'
						bg='white'
						shadow='xl'
						borderRadius='2px'
						border='1px solid'
						borderColor='gray.200'
						zIndex={99}
						opacity={isHovered ? 1 : 0}
						visibility={isHovered ? 'visible' : 'hidden'}
						pointerEvents={isHovered ? 'auto' : 'none'}
						transition='all 0.2s ease'
						minW='320px'
						maxW='400px'
						maxH='280px'
						overflowY='auto'
						overflowX='hidden'
						// Custom scrollbar styling
						css={{
							'&::-webkit-scrollbar': {
								width: '6px',
							},
							'&::-webkit-scrollbar-track': {
								background: '#f1f1f1',
								borderRadius: '10px',
							},
							'&::-webkit-scrollbar-thumb': {
								background: '#d1d1d1',
								borderRadius: '10px',
								'&:hover': {
									background: '#b1b1b1',
								},
							},
						}}>
						{dropdownItems?.map((item, idx) => (
							<Link
								key={item._id}
								href={`/category/${item.slug || item._id}`}>
								<Box
									display='flex'
									alignItems='center'
									justifyContent='space-between'
									gap={3}
									px={4}
									py={3}
									borderBottom='1px solid'
									borderLeftWidth='3px'
									borderColor='gray.100'
									_hover={{
										bg: 'gray.50',
										borderLeftColor: 'black',
									}}
									_last={{ borderBottom: 'none' }}
									transition='all 0.2s ease'
									cursor='pointer'
									position='relative'>
									{/* Item Label */}
									<Text
										fontSize='14px'
										textTransform='uppercase'
										letterSpacing='.5px'
										fontWeight='400'
										color='gray.800'
										_groupHover={{ fontWeight: '500' }}>
										{item?.name}
									</Text>

									{/* Optional: Subtle arrow indicator */}
									<Text
										fontSize='xs'
										color='gray.400'
										opacity={0}
										transform='translateX(-5px)'
										transition='all 0.2s ease'
										_groupHover={{
											opacity: 1,
											transform: 'translateX(0)',
										}}
										css={{
											'[data-hover] &': {
												opacity: 1,
												transform: 'translateX(0)',
											},
										}}>
										→
									</Text>
								</Box>
							</Link>
						))}
					</Box>
				</>
			)}
		</Box>
	);
};

export default HoverMenuItem;
