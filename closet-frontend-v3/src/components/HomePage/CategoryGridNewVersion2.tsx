'use client';
import React from 'react';
import { Box, Text, Container } from '@chakra-ui/react';
import CategoryCardOne from './CategoryCardOne';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// Import custom carousel styles
import './category-carousel.css';

type CategoryGridNewProps = {
	data: {
		_id: string;
		name: string;
		image: string;
		description?: string;
		isFeatured?: boolean;
		slug: string;
		displayInHomePage: boolean;
	}[];
};

const CategoryGridNewVersion2: React.FC<CategoryGridNewProps> = ({ data }) => {
	return (
		<Box
			pt={{ base: 8, md: 10 }}
			pb={{ base: 8, md: 10 }}
			bg='white'
			color='black'>
			<Container px={{ base: 4, md: 7, lg: '92px', '2xl': 20 }}>
				<Box
					textAlign='center'
					mb={{ base: 5, md: 6 }}>
					<Text {...titleCss}>Shop by Category</Text>
					<Text {...subTitleCss}>
						Discover our curated collections designed for every style and occasion
					</Text>
				</Box>

				{/* Swiper Carousel */}
				<Box
					position='relative'
					className='category-carousel'>
					<Swiper
						modules={[Autoplay, Pagination, Navigation]}
						spaceBetween={6}
						slidesPerView={3}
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
						{data.map((category, index) => (
							<SwiperSlide key={`${category._id}-${index}`}>
								<CategoryCardOne category={category} />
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
	letterSpacing: 'tight',
	mb: 2,
	textTransform: 'uppercase',
};

const subTitleCss: any = {
	fontSize: { base: 'sm', md: 'md' },
	color: '#52525b', // Always gray text for light theme
	maxW: '600px',
	mx: 'auto',
	lineHeight: '1.7',
};

const breakpoints = {
	640: {
		slidesPerView: 3,
		spaceBetween: 6,
	},
	768: {
		slidesPerView: 4,
		spaceBetween: 6,
	},
	1024: {
		slidesPerView: 5,
		spaceBetween: 6,
	},
	1280: {
		slidesPerView: 6,
		spaceBetween: 8,
	},
};

export default CategoryGridNewVersion2;
