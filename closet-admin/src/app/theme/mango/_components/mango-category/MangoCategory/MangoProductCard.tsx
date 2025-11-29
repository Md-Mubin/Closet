import { Box, Flex, FlexProps, HStack, Image, Text } from '@chakra-ui/react';
import React, { FC } from 'react';
import { useAppSelector } from '@/hooks';
import { CiHeart } from 'react-icons/ci';

// Import Swiper styles
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';

type MangoProductCardProps = FlexProps & {
	item: any;
	content: any;
	path: any;
	data: any;
	dataModel: any;
};

const MangoProductCard: FC<MangoProductCardProps> = ({
	item,
	content,
	path,
	data,
	dataModel,
	...props
}) => {
	const colors = ['red', 'green', 'blue'];

	const { display } = useAppSelector(state => state.builder);
	return (
		<Flex direction={'column'} mb={8} {...props}>
			<Flex w='415px' p={0}>
				<Swiper
					spaceBetween={50}
					slidesPerView={1}
					onSlideChange={() => console.log('slide change')}
					onSwiper={swiper => console.log(swiper)}
					navigation={{ enabled: true }}
					modules={[Navigation]}
					className='custom-swiper'
				>
					{item?.images?.map((image: any, index: number) => (
						<SwiperSlide key={index}>
							<Flex
								w='full'
								// w='410px'
								h='660px'
								position='relative'
								_hover={{
									'.hover-content': {
										opacity: 1,
										transform: 'translateY(0)',
									},
								}}
							>
								<Image w='full' h='auto' src={image} alt='' objectFit='cover' />
								<Flex
									className='hover-content'
									opacity={0}
									transform='translateY(20px)'
									transition='opacity 0.3s ease-in-out, transform 0.3s ease-in-out'
									w='full'
									bg='#e6e6e6b3'
									bottom={0}
									position='absolute'
									py={4}
									direction={'column'}
									justifyContent={'center'}
									gap={2}
								>
									<Text
										fontWeight={'700'}
										color={'#000'}
										align={'center'}
										fontSize={'13px'}
									>
										ADD SIZE
									</Text>
									<Flex
										justifyContent={'center'}
										gap={4}
										flexWrap='wrap'
										px={2}
									>
										{Array.from(
											new Set(
												item?.variations?.map(
													(variation: any) =>
														variation?.name?.toUpperCase().split('-')[0]
												)
											)
										).map((name: any, index) => (
											<Text as='button' key={index}>
												{name}
											</Text>
										))}
									</Flex>
								</Flex>
							</Flex>
						</SwiperSlide>
					))}
				</Swiper>
			</Flex>

			<Flex direction={'column'} p={1}>
				<Flex justifyContent={'space-between'} alignItems={'center'} pt='4px'>
					<Text
						{...content?.category?.catTitleCss}
						fontSize={{
							base: `${content?.category?.catTitleCss?.fontSize?.base}px`,
							md:
								display === 'sm'
									? `${content?.category?.catTitleCss?.fontSize?.base}px`
									: `${content?.category?.catTitleCss?.fontSize?.md}px`,
						}}
					>
						{item?.category?.name}
					</Text>
					<Box pr='16px' pt='4px'>
						<CiHeart size={20} />
					</Box>
				</Flex>
				<Text
					{...content?.category?.titleCss}
					fontSize={{
						base: `${content?.category?.titleCss?.fontSize?.base}px`,
						md:
							display === 'sm'
								? `${content?.category?.titleCss?.fontSize?.base}px`
								: `${content?.category?.titleCss?.fontSize?.md}px`,
					}}
				>
					{item?.name}
				</Text>

				<Text
					{...content?.category?.priceTitleCss}
					fontSize={{
						base: `${content?.category?.priceTitleCss?.fontSize?.base}px`,
						md:
							display === 'sm'
								? `${content?.category?.priceTitleCss?.fontSize?.base}px`
								: `${content?.category?.priceTitleCss?.fontSize?.md}px`,
					}}
				>
					BDT {item?.price}
				</Text>

				{/* Color Selection */}
				<HStack mt={4} spacing={2}>
					{colors?.map((color: string, index: number) => (
						<Box
							key={index}
							w='16px'
							h='16px'
							borderRadius='full'
							bg={color.toLowerCase()}
							border='1px solid'
							borderColor={'#ccc'}
							cursor='pointer'
							position='relative'
							_before={{
								content: '""',
								position: 'absolute',
								top: '-2px',
								right: '-2px',
								bottom: '-2px',
								left: '-2px',
								borderRadius: 'full',
								border: '1px solid #ccc',
							}}
							_hover={{
								borderColor: 'black',
							}}
						/>
					))}
				</HStack>
			</Flex>
		</Flex>
	);
};

export default MangoProductCard;
