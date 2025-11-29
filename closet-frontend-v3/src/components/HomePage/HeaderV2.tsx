'use client';
import { Badge, Box, Flex, HStack, Input, Text, VStack } from '@chakra-ui/react';
import { MenuContent, MenuItem, MenuRoot, MenuTrigger } from '@chakra-ui/react';
import React, { useEffect, useState } from 'react';
import { LuSearch, LuUser, LuLogOut } from 'react-icons/lu';
import Marquee from 'react-fast-marquee';
import MobileNav from '../Navbar/MobileNav';
import Link from 'next/link';
import CustomContainer from '../reusable/Container';
import { ShoppingCart } from 'lucide-react';
import MarqueeBar from './MarqueeBar';
import { useAppSelector } from '@/hooks';
import { useDispatch } from 'react-redux';
import { logout } from '@/store/slices/authSlice';
import CategoryNavbar from './CategoryNavbar';

const Header = () => {
	const [isHydrated, setIsHydrated] = useState(false);
	const dispatch = useDispatch();

	const { loggedIn } = useAppSelector(state => state.auth);

	// Hydration check (prevents mismatch)
	useEffect(() => {
		setIsHydrated(true);
	}, []);

	// Cart items
	const { cartItems } = useAppSelector(state => state.cart);
	const totalItems = cartItems.reduce((sum: number, item: any) => sum + (item.qty || 0), 0);

	// Handle logout
	const handleLogout = () => {
		dispatch(logout());
	};

	return (
		<>
			{/* Top Marquee Bar */}
			<MarqueeBar />

			{/* Main Header */}
			<Box {...containerCss}>
				<CustomContainer
					pt={0}
					pl={{ base: '0', lg: '92px' }}>
					<Flex
						justify='space-between'
						align='center'
						gap={{ base: 1, md: 4 }}
						w='100%'
						py={{ base: 2, md: 3 }}>
						{/* Mobile Menu */}
						<Box display={{ base: 'block', lg: 'none' }}>
							<MobileNav />
						</Box>

						{/* Logo */}
						<Link href='/'>
							<Text
								fontSize={{ base: '10px', md: '12px' }}
								fontWeight='700'
								color='black'
								letterSpacing='3px'
								textTransform='uppercase'>
								CLOSET 24/7
							</Text>
						</Link>

						{/* Search Bar */}
						<Box
							position='relative'
							flex='1'
							maxW='400px'
							display={{ base: 'none', lg: 'block' }}>
							<Input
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

						{/* Right Icons */}
						<HStack gap={6}>
							{/* Mobile Search Icon */}
							<VStack
								gap={1}
								cursor='pointer'
								display={{ base: 'flex', lg: 'none' }}
								align='center'>
								<LuSearch
									size={18}
									color='black'
								/>
								<Text
									display={{ base: 'none', md: 'block' }}
									fontSize='10px'
									fontWeight='400'
									textTransform='uppercase'
									letterSpacing='0.5px'>
									Search
								</Text>
							</VStack>

							{/* Cart Icon */}
							<Box position='relative'>
								<Link href='/cart'>
									<Flex
										gap={2}
										cursor='pointer'
										align='center'>
										<ShoppingCart
											size={18}
											color='black'
										/>
										{isHydrated && totalItems > 0 && <Badge {...badgeCss}>{totalItems}</Badge>}
									</Flex>
								</Link>
							</Box>

							{/* User/Login Icon with Dropdown */}
							{isHydrated && loggedIn ? (
								<MenuRoot>
									<MenuTrigger asChild>
										<Flex
											gap={1}
											cursor='pointer'
											align='center'>
											<LuUser
												size={18}
												color='black'
											/>
											<Text
												display={{ base: 'none', md: 'block' }}
												fontSize='10px'
												fontWeight='400'
												letterSpacing='0.5px'>
												Profile
											</Text>
										</Flex>
									</MenuTrigger>
									<MenuContent
										minW='150px'
										borderRadius='none'
										border='1px solid'
										borderColor='gray.200'
										boxShadow='lg'
										py={0}>
										<MenuItem
											value='profile'
											fontSize='sm'
											fontWeight='400'
											py={3}
											_hover={{ bg: 'gray.50' }}
											borderBottom='1px solid'
											borderColor='gray.100'
											asChild>
											<Link href='/profile'>
												<Flex
													align='center'
													gap={2}>
													<LuUser size={16} />
													<Text>Profile</Text>
												</Flex>
											</Link>
										</MenuItem>
										<MenuItem
											value='logout'
											fontSize='sm'
											fontWeight='400'
											py={3}
											_hover={{ bg: 'gray.50' }}
											onClick={handleLogout}>
											<Flex
												align='center'
												gap={2}>
												<LuLogOut size={16} />
												<Text>Logout</Text>
											</Flex>
										</MenuItem>
									</MenuContent>
								</MenuRoot>
							) : (
								<Link href='/login'>
									<Flex
										gap={1}
										cursor='pointer'
										align='center'>
										<LuUser
											size={18}
											color='black'
										/>
										<Text
											display={{ base: 'none', md: 'block' }}
											fontSize='10px'
											fontWeight='400'
											letterSpacing='0.5px'>
											Sign In
										</Text>
									</Flex>
								</Link>
							)}
						</HStack>
					</Flex>
				</CustomContainer>
			</Box>

			{/* Category Navigation */}
			<CategoryNavbar />
		</>
	);
};

const containerCss: any = {
	bg: 'white',
	borderBottom: '1px solid',
	borderColor: 'gray.200',
	position: 'sticky',
	top: '32px',
	zIndex: 1001,
	mt: '32px',
};

const badgeCss: any = {
	bg: 'red.500',
	color: 'white',
	borderRadius: 'full',
	position: 'absolute',
	top: '-8px',
	right: '-8px',
	fontSize: 'xs',
	minW: '20px',
	h: '20px',
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
	fontWeight: 'bold',
};

export default Header;
