import { useAppSelector } from '@/hooks';
import { Flex, Image } from '@chakra-ui/react';
import React, { FC } from 'react';

// Import Swiper styles
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';

type MangoProductSmallImageSectionProps = {
	singleProductData: any;
	display: any;
};
//builder
const MangoProductSmallImageSection: FC<MangoProductSmallImageSectionProps> = ({
	singleProductData,
	display,
}) => {
	return (
		<Flex
			w='400px'
			display={{ base: 'block', md: display === 'sm' ? 'block' : 'none' }}
		>
			<Swiper
				spaceBetween={50}
				slidesPerView={1}
				onSlideChange={() => console.log('slide change')}
				onSwiper={swiper => console.log(swiper)}
				navigation={{ enabled: true }}
				modules={[Navigation]}
				className='custom-swiper'
			>
				{singleProductData?.images?.map((image: any, index: number) => (
					<SwiperSlide key={index}>
						<Flex
							w='400px'
							// h='550px'
							position='relative'
							_hover={{
								'.hover-content': {
									opacity: 1,
									transform: 'translateY(0)',
								},
							}}
						>
							<Image w='full' h='auto' src={image} alt='' objectFit='cover' />
						</Flex>
					</SwiperSlide>
				))}
			</Swiper>
		</Flex>
	);
};

export default MangoProductSmallImageSection;