import { Flex, FlexProps, Image, Text } from '@chakra-ui/react';
import React, { FC } from 'react';
import { CiHeart } from 'react-icons/ci';
import { FaRegHeart } from 'react-icons/fa';
import { RxCross2 } from 'react-icons/rx';

type MangoCartProductCardLargeProps = FlexProps & {
	content: any;
	basic: any;
	// path: any;
	// dataModel: any;
	data: any;
	item: any;
	display?: any;
};

const MangoCartProductCardLarge: FC<MangoCartProductCardLargeProps> = ({
	content,
	data,
	basic,
	item,
	display,
	...props
}) => {
	return (
		<Flex direction={'column'} {...props} w='full'>
			<Flex
				w='full'
				h={{ base: '300px', md: '380px', xl: '300px' }}
				position={'relative'}
			>
				<Image
					src={item?.image}
					alt={item?.name}
					w='full'
					h='full'
					objectFit={'cover'}
				/>
				<Flex
					as={'button'}
					position={'absolute'}
					top={2}
					right={2}
					bg='#ffffff'
					p={1}
				>
					<RxCross2 />
				</Flex>
			</Flex>

			<Flex direction={'column'} p={1} gap={1}>
				<Flex justifyContent={'space-between'} gap={2}>
					<Text
						{...content?.cart?.productTitleCss}
						fontSize={{
							base: `${content?.cart?.productTitleCss?.fontSize?.base}px`,
							md: `${content?.cart?.productTitleCss?.fontSize?.md}px`,
						}}
					>
						{item?.name}
					</Text>
					<Flex as={'button'}>
						<CiHeart size={20} />
					</Flex>
				</Flex>
				<Text
					{...content?.cart?.productPriceCss}
					fontSize={{
						base: `${content?.cart?.productPriceCss?.fontSize?.base}px`,
						md: `${content?.cart?.productPriceCss?.fontSize?.md}px`,
					}}
				>
					BDT {item?.price}
				</Text>
				<Flex gap={6}>
					<Text
						{...content?.cart?.productQtyCss}
						fontSize={{
							base: `${content?.cart?.productQtyCss?.fontSize?.base}px`,
							md: `${content?.cart?.productQtyCss?.fontSize?.md}px`,
						}}
					>
						Qty: 1
					</Text>
					<Text
						{...content?.cart?.productSizeCss}
						fontSize={{
							base: `${content?.cart?.productSizeCss?.fontSize?.base}px`,
							md: `${content?.cart?.productSizeCss?.fontSize?.md}px`,
						}}
					>
						XL
					</Text>
				</Flex>
			</Flex>
		</Flex>
	);
};

export default MangoCartProductCardLarge;
