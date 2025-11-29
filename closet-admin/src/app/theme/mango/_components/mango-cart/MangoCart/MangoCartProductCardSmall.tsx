import { Flex, Grid, Image, Text } from '@chakra-ui/react';
import React, { FC } from 'react';
import { CiHeart } from 'react-icons/ci';
import { FaRegHeart } from 'react-icons/fa';
import { RxCross2 } from 'react-icons/rx';

type MangoCartProductCardSmallProps = {
	content: any;
	basic: any;
	path: any;
	data: any;
	dataModel: any;
	item: any;
	display: any;
};

const MangoCartProductCardSmall: FC<MangoCartProductCardSmallProps> = ({
	dataModel,
	content,
	path,
	data,
	basic,
	item,
	display,
}) => {
	return (
		<Grid templateColumns={'2fr 3fr'}>
			<Flex>
				<Image src={item?.image} alt='' w='full' h='auto' />
			</Flex>

			<Flex
				justifyContent={'space-between'}
				direction={'column'}
				w='full'
				p={2}
			>
				<Flex
					justifyContent={'flex-end'}
					alignItems={'center'}
					gap={6}
					py={2}
					px={6}
				>
					<Flex as='button'>
						<CiHeart size={20} />
					</Flex>
					<Flex as='button'>
						<RxCross2 size={20} />
					</Flex>
				</Flex>

				<Flex direction='column' gap={2}>
					<Flex direction='column'>
						<Text
							{...content?.cart?.productTitleCss}
							fontSize={{
								base: `${content?.cart?.productTitleCss?.fontSize?.base}px`,
								md:
									display === 'sm'
										? `${content?.cart?.productTitleCss?.fontSize?.base}px`
										: `${content?.cart?.productTitleCss?.fontSize?.md}px`,
							}}
						>
							{item?.name}
						</Text>
						<Text
							{...content?.cart?.productPriceCss}
							fontSize={{
								base: `${content?.cart?.productPriceCss?.fontSize?.base}px`,
								md:
									display === 'sm'
										? `${content?.cart?.productPriceCss?.fontSize?.base}px`
										: `${content?.cart?.productPriceCss?.fontSize?.md}px`,
							}}
						>
							BDT: {item?.price}
						</Text>
					</Flex>

					<Flex direction='column'>
						<Text
							{...content?.cart?.productQtyCss}
							fontSize={{
								base: `${content?.cart?.productQtyCss?.fontSize?.base}px`,
								md:
									display === 'sm'
										? `${content?.cart?.productQtyCss?.fontSize?.base}px`
										: `${content?.cart?.productQtyCss?.fontSize?.md}px`,
							}}
						>
							Qty: 1
						</Text>
						<Text
							{...content?.cart?.productSizeCss}
							fontSize={{
								base: `${content?.cart?.productSizeCss?.fontSize?.base}px`,
								md:
									display === 'sm'
										? `${content?.cart?.productSizeCss?.fontSize?.base}px`
										: `${content?.cart?.productSizeCss?.fontSize?.md}px`,
							}}
						>
							XL
						</Text>
					</Flex>
				</Flex>
			</Flex>
		</Grid>
	);
};

export default MangoCartProductCardSmall;