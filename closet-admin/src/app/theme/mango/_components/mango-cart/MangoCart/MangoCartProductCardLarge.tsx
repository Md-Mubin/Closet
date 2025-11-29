import { Flex, FlexProps, Image, Text } from '@chakra-ui/react';
import React, { FC } from 'react';
import { CiHeart } from 'react-icons/ci';
import { FaRegHeart } from 'react-icons/fa';
import { RxCross2 } from 'react-icons/rx';

type MangoCartProductCardLargeProps = FlexProps & {
	content: any;
	basic: any;
	path: any;
	data: any;
	dataModel: any;
  item: any;
  display: any
};

const MangoCartProductCardLarge: FC<MangoCartProductCardLargeProps> = ({
	dataModel,
	content,
	path,
	data,
	basic,
  item,
  display,
	...props
}) => {
	return (
		<Flex direction={'column'} {...props}>
			<Flex
				// w='350px'
				h='400px'
				position={'relative'}
			>
				<Image src={item?.image} alt={item?.name} w='full' h='auto' />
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
							md:
								display === 'sm'
									? `${content?.cart?.productTitleCss?.fontSize?.base}px`
									: `${content?.cart?.productTitleCss?.fontSize?.md}px`,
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
						md:
							display === 'sm'
								? `${content?.cart?.productPriceCss?.fontSize?.base}px`
								: `${content?.cart?.productPriceCss?.fontSize?.md}px`,
					}}
				>
					BDT {item?.price}
				</Text>
				<Flex gap={6}>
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
	);
};

export default MangoCartProductCardLarge;