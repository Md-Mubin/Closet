'use client';
import { Badge, Box, Flex, Grid, Text, VStack, Center, Image } from '@chakra-ui/react';
import { Portal, Menu } from '@chakra-ui/react';
import React, { useEffect, useState } from 'react';
import { LuSearch, LuUser, LuLogOut } from 'react-icons/lu';
import MobileNav from '../Navbar/MobileNav';
import Link from 'next/link';
import CustomContainer from '../reusable/Container';
import { ShoppingCart } from 'lucide-react';
import MarqueeBar from './MarqueeBar';
import { useAppSelector } from '@/hooks';
import { useDispatch } from 'react-redux';
import { logout } from '@/store/slices/authSlice';
import CategoryNavbar from './CategoryNavbar';
import SearchDropdown from './SearchDropdown';
import getContentBySlug from '@/hooks/getContentBySlug';
import { toaster, Toaster } from '../ui/toaster';

const Header = ({ contents }: any) => {
	const [isHydrated, setIsHydrated] = useState(false);
	const dispatch = useDispatch();
	const { loggedIn } = useAppSelector(state => state.auth);

	// Get logo from contents
	const logoContent = getContentBySlug(contents, 'nav-logo');
	const logoSrc = logoContent?.image;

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
		toaster.success({ title: 'Logged Out Successfully' });
	};

	return (
		<>
			{/* Top Marquee Bar */}
			<MarqueeBar contents={contents} />
			{/* Main Header */}
			<Toaster />
			<Box {...containerCss}>
				<CustomContainer pt={0}>
					<Grid {...containerGrid}>
						{/* Mobile Menu */}
						<Box display={{ base: 'block', lg: 'none' }}>
							<MobileNav />
						</Box>

						{/* Logo */}
						<Link href='/'>
							<Flex
								align='center'
								justify={{ base: 'center', lg: 'flex-start' }}>
								<Image
									src={logoSrc}
									alt={logoContent?.name}
									h='48px'
									bgColor='white'
									flexShrink={0}
								/>
							</Flex>
						</Link>

						{/* Search Bar */}
						<Center display={{ base: 'none', lg: 'block' }}>
							<SearchDropdown />
						</Center>

						{/* Right Icons */}
						<Flex
							gap={3}
							justify='flex-end'
							align='center'>
							{/* Mobile Search Icon */}
							<VStack
								gap={1}
								cursor='pointer'
								display={{ base: 'flex', lg: 'none' }}
								align='center'>
								<Link
									href='/search'
									style={{ padding: '8px' }}>
									<LuSearch
										size={18}
										color='black'
									/>
								</Link>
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
										p={2}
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
								<Menu.Root>
									<Menu.Trigger asChild>
										<Flex
											p={2}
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
									</Menu.Trigger>
									<Portal>
										<Menu.Positioner>
											<Menu.Content {...menuContentCss}>
												<Menu.Item
													value='profile'
													{...menuItemCss}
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
												</Menu.Item>
												<Menu.Item
													value='logout'
													{...menuItemCss}
													onClick={handleLogout}>
													<Flex
														align='center'
														gap={2}>
														<LuLogOut size={16} />
														<Text>Logout</Text>
													</Flex>
												</Menu.Item>
											</Menu.Content>
										</Menu.Positioner>
									</Portal>
								</Menu.Root>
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
						</Flex>
					</Grid>
				</CustomContainer>
			</Box>

			{/* Category Navigation */}
			<CategoryNavbar />
		</>
	);
};

const menuContentCss: any = {
	zIndex: 1002,
	minW: '150px',
	borderRadius: '4px',
	border: '1px solid',
	borderColor: 'gray.200',
	boxShadow: 'lg',
	py: 0,
};

const containerGrid: any = {
	h: '60px',
	alignItems: 'center',
	gridTemplateColumns: { base: '1fr 1fr 1fr', md: '1fr 3fr 1fr' },
	gap: { base: 1, md: 4 },
	w: '100%',
};

const menuItemCss: any = {
	fontSize: 'sm',
	fontWeight: '400',
	py: 3,
	_hover: { bg: 'gray.50' },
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
