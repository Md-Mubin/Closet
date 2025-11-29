'use client';
import { Box, Container, Image, Text, VStack, Button, HStack } from '@chakra-ui/react';
import React from 'react';
import Link from 'next/link';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

const HeroBanner = ({ bannerData }: any) => (
	<Box
		position='relative'
		w='100%'
		h='100%'>
		<Swiper
			modules={[Autoplay, Pagination]}
			autoplay={{ delay: 5000, disableOnInteraction: false }}
			pagination={{
				clickable: true,
				bulletActiveClass: 'swiper-pagination-bullet-active',
				bulletClass: 'swiper-pagination-bullet',
			}}
			loop
			className='hero-swiper'>
			{bannerData?.map((slide: any) => (
				<SwiperSlide key={slide?._id}>
					<Box
						bgImage={`url('${slide?.image}')`}
						{...heroImageBg}>
						<Box
							position='absolute'
							inset={0}
							bg='blackAlpha.500'
						/>

						{/* Content */}
						<Container
							position='relative'
							zIndex={2}
							px={{ base: 4, md: 8, lg: '92px' }}>
							<VStack
								align={{ base: 'center', md: 'flex-start' }}
								textAlign={{ base: 'center', md: 'left' }}
								maxW='600px'
								gap={6}>
								{/* Subtitle */}
								<Text
									fontSize={{ base: 'sm', md: 'md' }}
									fontWeight='400'
									letterSpacing='widest'
									color='white'
									opacity='0.9'>
									{slide?.subTitle}
								</Text>

								{/* Main Title */}
								<Text
									fontSize={{ base: '3xl', md: '5xl', lg: '6xl' }}
									fontWeight='300'
									letterSpacing='wider'
									color='white'
									lineHeight='1.1'>
									{slide?.title}
								</Text>

								{/* Description */}
								<Text
									fontSize={{ base: 'md', md: 'lg' }}
									fontWeight='300'
									color='white'
									opacity='0.95'
									lineHeight='1.6'
									maxW='500px'>
									{slide?.description}
								</Text>

								{/* CTA Buttons */}
								<HStack
									gap={{ base: 2, md: 4 }}
									pt={2}
									flexDirection={{ base: 'row', md: 'row' }}
									//  Buttons inline on mobile
									//  Row was *already* default for md and above, so no change
									justifyContent={{ base: 'center', md: 'flex-start' }}
									//  Center only on mobile, desktop stays left-aligned
									w='full'>
									<Link href={slide?.href}>
										<Button
											{...buttonCss}
											bg='black'>
											{slide?.btnText}
										</Button>
									</Link>
									<Link href='/categories'>
										<Button
											variant='outline'
											{...buttonCss}>
											VIEW ALL
										</Button>
									</Link>
								</HStack>
							</VStack>
						</Container>
					</Box>
				</SwiperSlide>
			))}
		</Swiper>

		{/* Custom Pagination Styles */}
		<style
			jsx
			global>{`
			.hero-swiper .swiper-pagination {
				bottom: 30px;
			}
			@media (max-width: 768px) {
				.hero-swiper .swiper-pagination {
					bottom: 5px;
				}
			}
			.hero-swiper .swiper-pagination-bullet {
				width: 12px;
				height: 12px;
				background: rgba(255, 255, 255, 0.5);
				opacity: 1;
				margin: 0 6px;
				transition: all 0.3s ease;
			}
			.hero-swiper .swiper-pagination-bullet-active {
				background: white;
				transform: scale(1.2);
			}
		`}</style>
	</Box>
);

const heroImageBg = {
	bgSize: 'cover',
	bgPos: 'center center',
	h: { base: '35vh', md: '84vh' },
	color: 'white',
	position: 'relative',
	display: 'flex',
	alignItems: 'center',
	justifyContent: { base: 'center', md: 'flex-start' },
};

const buttonCss = {
	borderColor: 'white',
	color: 'white',
	borderRadius: 'none',
	fontWeight: '500',
	fontSize: { base: 'xs', md: 'sm' },
	px: { base: 3, md: 8 },
	py: { base: 3, md: 6 },
	h: { base: '32px', md: '52px' },
	minW: { base: '100px', md: '160px' },
	_hover: {
		bg: 'whiteAlpha.200',
		borderColor: 'gray.200',
		transform: { base: 'translateY(-1px)', md: 'translateY(-2px)' },
	},
};

export default HeroBanner;
