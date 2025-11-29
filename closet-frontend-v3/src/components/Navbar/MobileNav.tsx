'use client';
import React, { useState } from 'react';
import { Drawer, Portal, CloseButton, VStack, Flex, Text, Box } from '@chakra-ui/react';
import Link from 'next/link';
import PrimaryButton from '../reusable/PrimaryButton';
import { TbMenu } from 'react-icons/tb';
import { useGetAllQuery } from '@/store/services/commonApi';
import { keyframes } from '@emotion/react';

const MobileNav = () => {
	const [open, setOpen] = useState(false);
	const { data } = useGetAllQuery({
		path: '/user-api/categories',
		limit: 10,
		sort: 'priority',
		filter: {
			isActive: true,
		},
	});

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
		<Drawer.Root
			open={open}
			onOpenChange={e => setOpen(e.open)}
			placement='start'>
			<Drawer.Trigger asChild>
				<PrimaryButton
					variant='outline'
					border='none'
					size='md'
					display={{ base: 'inline-flex', lg: 'none' }}
					aria-label='Open menu'>
					<TbMenu size={32} />
				</PrimaryButton>
			</Drawer.Trigger>
			<Portal>
				<Drawer.Backdrop bg='blackAlpha.600' />
				<Drawer.Positioner>
					<Drawer.Content
						maxWidth='320px'
						bg='white'
						boxShadow='2xl'>
						<Drawer.Header
							borderBottomWidth='1px'
							borderColor='gray.100'
							py={5}>
							<Drawer.Title
								fontSize='lg'
								fontWeight='600'
								letterSpacing='1px'
								color='black'>
								MENU
							</Drawer.Title>
							<Drawer.CloseTrigger asChild>
								<CloseButton
									size='sm'
									color='gray.600'
									_hover={{ bg: 'gray.100', color: 'black' }}
								/>
							</Drawer.CloseTrigger>
						</Drawer.Header>

						<Drawer.Body py={6}>
							<VStack
								gap={2}
								align='stretch'>
								<Link href={'/'}>
									<Box
										onClick={() => setOpen(false)}
										{...itemContainerCss}>
										<Flex
											align='center'
											justify='space-between'>
											<Text {...nameCss}>Home</Text>
											<Text
												fontSize='lg'
												color='gray.400'>
												›
											</Text>
										</Flex>
									</Box>
								</Link>
								<Link href={'/categories'}>
									<Box
										onClick={() => setOpen(false)}
										{...itemContainerCss}>
										<Flex
											align='center'
											justify='space-between'>
											<Text {...nameCss}>All Categories</Text>
											<Text
												fontSize='lg'
												color='gray.400'>
												›
											</Text>
										</Flex>
									</Box>
								</Link>
								<Link href={'/collection/sale'}>
									<Box
										onClick={() => setOpen(false)}
										{...itemContainerCss}>
										<Flex
											align='center'
											justify='space-between'>
											<Text
												{...nameCss}
												color='red.500'
												animation={`${flash} 0.8s infinite`}>
												SALE
											</Text>
											<Text
												fontSize='lg'
												color='gray.400'>
												›
											</Text>
										</Flex>
									</Box>
								</Link>
								{data?.doc?.map((item: any, index: number) => (
									<Link
										href={`/category/${item?.slug}`}
										key={item?._id}>
										<Box
											onClick={() => setOpen(false)}
											{...itemContainerCss}>
											<Flex
												align='center'
												justify='space-between'>
												<Text {...nameCss}>{item?.name}</Text>
												<Text
													fontSize='lg'
													color='gray.400'>
													›
												</Text>
											</Flex>
										</Box>
									</Link>
								))}
							</VStack>
						</Drawer.Body>
					</Drawer.Content>
				</Drawer.Positioner>
			</Portal>
		</Drawer.Root>
	);
};

const itemContainerCss: any = {
	pr: 4,
	py: 3,
	borderRadius: 'md',
	transition: 'all 0.2s',
	position: 'relative',
};

const nameCss: any = {
	fontWeight: '500',
	fontSize: '16px',
	color: 'gray.800',
	letterSpacing: '1px',
	// fontFamily: '"Zalando Sans Expanded", sans-serif',
	textTransform: 'uppercase',
};

export default MobileNav;
