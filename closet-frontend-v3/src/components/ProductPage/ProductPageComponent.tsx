'use client';
import React, { useState, useEffect } from 'react';
import { Grid, Box, Text, Container } from '@chakra-ui/react';
import GridLeftPart from './GridLeftPart';
import GridRightPart from './GridRightPartNew';
import AdditionalInfo from './AdditionalInfo';
import CustomContainer from '../reusable/Container';
import TabSection from './TabSectionNew';
import { useGetAllQuery } from '@/store/services/commonApi';
import Breadcrumb from '../library/Breadcrumb';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import '../HomePage/category-carousel.css';
import ModernProductCard from '../reusable/ModernProductCard';

const ProductPageComponent = ({ singleProduct }: any) => {
	const productData = singleProduct;
	const [selectedImage, setSelectedImage] = useState(productData?.images[0]);
	const [selectedSize, setSelectedSize] = useState('');
	const [selectedColor, setSelectedColor] = useState('');

	const { data } = useGetAllQuery(
		{
			path: 'user-api/products',
			limit: 8,
			filters: { category: singleProduct?.category?._id },
		},
		{
			skip: !singleProduct?.category?._id,
		}
	);

	// Filter out current product and get related products
	const relatedProducts =
		data?.doc?.filter((prod: any) => prod._id !== singleProduct?._id).slice(0, 8) || [];

	// Update selected image when color/size changes
	useEffect(() => {
		if (!selectedColor && !selectedSize) {
			// Use default product image
			setSelectedImage(productData?.images?.[0] || productData?.image);
			return;
		}

		// Find matching variation
		const matchingVariation = productData?.variations?.find((variation: any) => {
			const sizeAttr = variation.attributes?.find((attr: any) => attr.label === 'size');
			const colorAttr = variation.attributes?.find((attr: any) => attr.label === 'color');

			return (
				(!selectedSize || sizeAttr?.value === selectedSize) &&
				(!selectedColor || colorAttr?.value === selectedColor)
			);
		});

		// Update image if variation has specific images
		if (matchingVariation?.images?.[0]?.[0]) {
			setSelectedImage(matchingVariation.images[0][0]);
		} else if (productData?.images?.[0]) {
			setSelectedImage(productData.images[0]);
		}
	}, [selectedColor, selectedSize, productData]);

	useEffect(() => {
		setSelectedSize(
			productData?.variations?.[0]?.attributes?.find((attr: any) => attr.label === 'size')?.value ||
				''
		);
		setSelectedColor(
			productData?.variations?.[0]?.attributes?.find((attr: any) => attr.label === 'color')
				?.value || ''
		);
	}, [productData]);

	return (
		<>
			<CustomContainer pt={6}>
				{/* Breadcrumb Navigation */}
				<Breadcrumb
					data={[
						{ title: 'Home', href: '/' },
						{
							title: singleProduct?.category?.name,
							href: `/category/${singleProduct?.category?.slug}`,
						},
						{ title: singleProduct?.name },
					]}
				/>

				{/* Main Product Grid */}
				<Grid
					templateColumns={{ base: '1fr', lg: '1fr 1fr' }}
					gap={{ base: 4, lg: 8 }}
					py={2}
					mb={8}>
					<GridLeftPart
						product={singleProduct}
						selectedImage={selectedImage}
						setSelectedImage={setSelectedImage}
					/>

					<GridRightPart
						product={productData}
						selectedSize={selectedSize}
						setSelectedSize={setSelectedSize}
						selectedColor={selectedColor}
						setSelectedColor={setSelectedColor}
					/>
				</Grid>

				{/* Product Details Tabs */}
				<TabSection product={singleProduct} />
			</CustomContainer>

			{/* Related Products Section */}
			{relatedProducts.length > 0 && (
				<Box py={{ base: 8, md: 12 }} bg='white'>
					<Container px={{ base: 4, md: 7, lg: '92px', '2xl': 20 }}>
						<Box
							textAlign='center'
							mb={{ base: 6, md: 8 }}>
							<Text
								fontSize={{ base: '2xl', md: '3xl', lg: '4xl' }}
								fontWeight='600'
								color='black'
								mb={2}>
								Related Products
							</Text>
						</Box>

						{/* Swiper Carousel with Auto-Slide */}
						<Box
							position='relative'
							className='category-carousel'>
							<Swiper
								modules={[Autoplay, Pagination, Navigation]}
								spaceBetween={16}
								slidesPerView={2}
								loop={relatedProducts.length > 4}
								rewind={relatedProducts.length <= 4}
								autoplay={
									relatedProducts.length > 2
										? {
												delay: 2000,
												disableOnInteraction: false,
												pauseOnMouseEnter: true,
												stopOnLastSlide: false,
										  }
										: false
								}
								speed={800}
								breakpoints={{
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
								}}
								pagination={{
									clickable: true,
									dynamicBullets: true,
								}}
								navigation={relatedProducts.length > 2}
								style={{
									paddingBottom: '50px',
								}}>
								{relatedProducts.map((product: any) => (
									<SwiperSlide key={product._id}>
										<ModernProductCard product={product} />
									</SwiperSlide>
								))}
							</Swiper>
						</Box>
					</Container>
				</Box>
			)}

			{/* Additional Info */}
			<AdditionalInfo />
		</>
	);
};

export default ProductPageComponent;
