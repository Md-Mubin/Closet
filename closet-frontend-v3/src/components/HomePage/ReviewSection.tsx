'use client';
import React from 'react';
import { Box, Text, Container, Image } from '@chakra-ui/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// Import custom carousel styles
import './category-carousel.css';
import getContentBySlug from '@/hooks/getContentBySlug';

type CategoryGridNewProps = {
	data: any;
};

const ReviewSection: React.FC<CategoryGridNewProps> = ({ data }) => {
	const contents = getContentBySlug(data, 'home-reviews');
	if (!contents?.isVisible) return null;
	return (
		<Box
			pt={{ base: 4, md: 8 }}
			pb={{ base: 6, md: 16 }}
			bg='white'
			color='black'>
			<Container px={{ base: 4, md: 7, lg: '92px', '2xl': 20 }}>
				<Box
					textAlign='center'
					mb={{ base: 8, md: 12 }}>
					<Text {...titleCss}>{contents?.content || 'Customer Reviews'}</Text>
					{contents?.subContent && <Text {...subTitleCss}>{contents?.subContent}</Text>}
				</Box>

				{/* Swiper Carousel */}
				<Box
					position='relative'
					className='category-carousel'>
					<Swiper
						modules={[Autoplay, Pagination, Navigation]}
						spaceBetween={16}
						slidesPerView={1}
						loop={true}
						autoplay={{
							delay: 1200,
							disableOnInteraction: false,
							pauseOnMouseEnter: true,
						}}
						speed={800}
						breakpoints={breakpoints}
						pagination={{
							clickable: true,
							dynamicBullets: true,
						}}
						navigation={true}
						style={{
							paddingBottom: '50px',
						}}>
						{contents?.gallery?.map((item: string, i: number) => (
							<SwiperSlide key={i}>
								<Image
									src={item}
									alt={`Review Image ${i + 1}`}
									minW='300px'
									h='400px'
									borderRadius='8px'
									objectFit='cover'
								/>
							</SwiperSlide>
						))}
					</Swiper>
				</Box>
			</Container>
		</Box>
	);
};

const titleCss: any = {
	fontSize: { base: '2xl', md: '3xl', lg: '4xl' },
	fontWeight: '600',
	color: '#18181b', // Always dark text for light theme
	mb: 2,
};

const subTitleCss: any = {
	fontSize: { base: 'sm', md: 'md' },
	color: '#52525b', // Always gray text for light theme
	maxW: '600px',
	mx: 'auto',
	lineHeight: '1.7',
	// textDecoration: 'underline',
	cursor: 'pointer',
	_hover: {
		color: '#000000',
	},
};

const breakpoints = {
	640: {
		slidesPerView: 2,
		spaceBetween: 16,
	},
	768: {
		slidesPerView: 3,
		spaceBetween: 16,
	},
	1024: {
		slidesPerView: 4,
		spaceBetween: 16,
	},
	1280: {
		slidesPerView: 4,
		spaceBetween: 20,
	},
};

export default ReviewSection;
