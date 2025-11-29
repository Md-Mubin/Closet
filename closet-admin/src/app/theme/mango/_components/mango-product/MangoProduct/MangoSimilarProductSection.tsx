import { generateTextModel, HoverContentContainer } from '@/components/library';
import { Flex, Image, Text } from '@chakra-ui/react';
import React, { FC } from 'react';

type MangoSimilarProductSectionProps = {
	display: any;
	content: any;
	basic: any;
	path: any;
	data: any;
	// dataModel: any;
	productData: any;
};

const similarHeaderDataModel = [
	{
		startOfSection: true,
		sectionTitle: 'Similar Section Style',
		name: 'product.similar.p.md',
		label: 'Padding (Desktop)',
		type: 'number',
		span: 1,
	},
	{
		name: 'product.similar.p.base',
		label: 'Padding (Mobile)',
		type: 'number',
		span: 1,
	},
	...generateTextModel('product.similar.headerCss', 'Similar Header Style'),
];

const MangoSimilarProductSection: FC<MangoSimilarProductSectionProps> = ({
	display,
	// dataModel,
	content,
	path,
	data,
	basic,
	productData,
}) => {
	return (
		<Flex
			px={0}
			w={{ base: '400px', md: display === 'sm' ? '400px' : '100%' }}
			direction='column'
		>
			<Flex>
				<Flex>
					<HoverContentContainer
						component={true}
						type={'content'}
						path={path}
						title='Title'
						data={content}
						dataModel={similarHeaderDataModel}
					>
						<Text
							{...content?.product?.similar?.headerCss}
							fontSize={{
								base: `${content?.product?.similar?.headerCss?.fontSize?.base}px`,
								md:
									display === 'sm'
										? `${content?.product?.similar?.headerCss?.fontSize?.base}px`
										: `${content?.product?.similar?.headerCss?.fontSize?.md}px`,
							}}
							p={{
								base: content?.product?.similar?.p?.base,
								md:
									display === 'sm'
										? content?.product?.similar?.p?.base
										: content?.product?.similar?.p?.md,
							}}
						>
							Similar products
						</Text>
					</HoverContentContainer>
				</Flex>
			</Flex>
			<Flex
				gap={'1px'}
				overflowX='auto'
				whiteSpace='nowrap'
				sx={{
					'&::-webkit-scrollbar': {
						display: 'none',
					},
					scrollbarWidth: 'none',
					'-ms-overflow-style': 'none',
				}}
				w='full'
			>
				{productData?.doc?.map((item: any, index: number) => (
					<Flex key={index} minW='250px' maxW='350px' h='auto'>
						<Image src={item?.image} alt={item?.name} w='full' h='auto' />
					</Flex>
				))}
			</Flex>
		</Flex>
	);
};

export default MangoSimilarProductSection;