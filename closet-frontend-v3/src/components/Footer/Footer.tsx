// components/Footer/Footer.tsx
import React from 'react';
import {
	Box,
	Grid,
	Text,
	VStack,
	HStack,
	Flex,
	Link as CLink,
	Image,
	Icon,
	Center,
} from '@chakra-ui/react';
import { footerLinksData } from '../data/footerData';
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import CustomContainer from '../reusable/Container';
import { useGetAllQuery } from '@/store/services/commonApi';
import Link from 'next/link';
import getContentBySlug from '@/hooks/getContentBySlug';

export interface SocialLink {
	icon: React.ElementType;
	href?: string;
}

export const socialLinks: SocialLink[] = [
	{ icon: Facebook, href: 'https://facebook.com' },
	{ icon: Instagram, href: 'https://instagram.com' },
	{ icon: Linkedin, href: 'https://linkedin.com' },
	{ icon: Youtube, href: 'https://youtube.com' },
];

interface FooterProps {
	categoryData?: any[];
	collectionData?: any[];
	contents?: any;
}

const Footer: React.FC<FooterProps> = ({ categoryData = [], collectionData = [], contents }) => {
	const { data: catData } = useGetAllQuery({
		path: '/user-api/categories',
		limit: 5,
	});
	const { data: collData } = useGetAllQuery({
		path: '/user-api/collections',
		limit: 5,
	});

	// Get footer logo from contents
	const footerLogoContent = getContentBySlug(contents, 'footer-logo');
	const footerLogoSrc = footerLogoContent?.image;

	return (
		<Box
			bg='#000000'
			py={10}
			pb={4}
			color='white'
			w='100%'>
			<CustomContainer pt={0}>
				<Flex
					direction={{ base: 'column', md: 'row' }}
					justify='space-between'
					align={{ base: 'flex-start', md: 'center' }}
					gap={4}>
					{/* Footer Logo - Dynamic from CMS */}
					<Link href='/'>
						<Image
							src={footerLogoSrc}
							alt={footerLogoContent?.name}
							w='120px'
							bgColor='white'
							flexShrink={0}
						/>
					</Link>
				</Flex>

				<Grid
					py={8}
					templateColumns={{ base: '1fr', md: 'repeat(5, 1fr)' }}
					gap={8}>
					{/* About Section */}
					<VStack
						align='flex-start'
						gap={3}>
						<Text
							fontSize='14px'
							fontWeight='bold'
							color='white'
							textTransform='uppercase'>
							About Closet 24/7
						</Text>
						<Text
							fontSize='12px'
							color='gray.400'
							lineHeight='1.4'>
							Discover the latest fashion trends at Closet 24/7. Your go-to destination for stylish
							clothing, accessories, and timeless pieces that define your unique style.
						</Text>
						<Text
							fontSize='12px'
							color='gray.400'
							lineHeight='1.4'
							cursor='pointer'>
							Contact Us
						</Text>
						{/* Social Media Links */}
						<HStack
							gap={2}
							mt={2}>
							{socialLinks.map((social, index) => (
								<CLink
									href={social?.href}
									target='_blank'
									key={index}>
									<Center
										w='32px'
										h='32px'
										bg='gray.800'
										borderRadius='4px'
										cursor='pointer'
										_hover={{ bg: 'gray.600' }}>
										<Icon
											as={social.icon}
											color='white'
										/>
									</Center>
								</CLink>
							))}
						</HStack>
					</VStack>

					{/* Static Sections (Customer Service, Information, etc.) */}
					{footerLinksData.slice(1, 3).map((section, index) => (
						<VStack
							key={index}
							align='flex-start'
							gap={3}>
							<Text
								fontSize='14px'
								fontWeight='bold'
								color='white'
								textTransform='uppercase'>
								{section.title}
							</Text>
							{section.links.map((link, linkIndex) => (
								<Link
									key={linkIndex}
									href={link.route}>
									<Text
										fontSize='12px'
										color='gray.400'
										_hover={{ color: 'white', textDecoration: 'none' }}
										cursor='pointer'
										lineHeight='1.4'>
										{link.name}
									</Text>
								</Link>
							))}
						</VStack>
					))}

					{/* Dynamic Categories Section */}
					<VStack
						align='flex-start'
						gap={3}>
						<Text
							fontSize='14px'
							fontWeight='bold'
							color='white'
							textTransform='uppercase'>
							Categories
						</Text>
						{catData?.doc?.map((cat: any, index: number) => (
							<Link
								key={index}
								href={`/category/${cat?.slug}`}>
								<Text
									fontSize='12px'
									color='gray.400'
									_hover={{ color: 'white', textDecoration: 'none' }}>
									{cat?.name}
								</Text>
							</Link>
						))}
					</VStack>

					{/* Dynamic Collections Section */}
					<VStack
						align='flex-start'
						gap={3}>
						<Text
							fontSize='14px'
							fontWeight='bold'
							color='white'
							textTransform='uppercase'>
							Collections
						</Text>
						{collData?.doc?.map((cat: any, index: number) => (
							<Link
								key={index}
								href={`/collection/${cat?.slug}`}>
								<Text
									fontSize='12px'
									color='gray.400'
									_hover={{ color: 'white', textDecoration: 'none' }}>
									{cat?.name}
								</Text>
							</Link>
						))}
					</VStack>
				</Grid>

				{/* Footer Bottom - Copyright Section */}
				<Box
					borderTop='1px solid'
					borderColor='gray.500'
					py={6}
					pb={2}>
					<VStack
						gap={4}
						align='flex-start'>
						<HStack
							gap={4}
							align='center'>
							<Text
								fontSize='12px'
								color='gray.400'>
								©2025 Closet 24/7 | All Rights Reserved
							</Text>
						</HStack>
					</VStack>
				</Box>
			</CustomContainer>
		</Box>
	);
};

export default Footer;
