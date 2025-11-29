import { generateTextModel, HoverContentContainer } from '@/components/library';
import { useAppSelector } from '@/hooks';
import { Flex, Text } from '@chakra-ui/react';
import React, { FC } from 'react';

type MangoProductDescriptionSectionProps = {
	content: any;
	basic: any;
	path: any;
	data: any;
	// dataModel: any;
	singleProductData: any
};

const descriptionContainerModel = [
	{
		startOfSection: true,
		sectionTitle: 'Description Container Style',
		name: 'product.description.bg',
		label: 'Description Background Color',
		type: 'color',
	},
	{
		name: 'product.description.p.md',
		label: 'Description Padding (Desktop)',
		type: 'number',
		span: 1,
	},
	{
		name: 'product.description.p.base',
		label: 'Description Padding (mobile)',
		type: 'number',
		span: 1,
	},
	...generateTextModel('product.description.headerCss', 'Header Style'),
	...generateTextModel('product.description.detailsCss', 'Details Style'),
];

const MangoProductDescriptionSection: FC<MangoProductDescriptionSectionProps> = ({
	// dataModel,
	content,
	path,
	data,
	basic,
	singleProductData,
}) => {
    const { display } = useAppSelector(state => state.builder);
	return (
		<HoverContentContainer
			title='Product Section'
			data={content}
			bg={data?.basic?.bgColor}
			dataModel={descriptionContainerModel}
			path={path}
			section={true}
		>
			<Flex
				p={{
					base: content?.product?.description?.p?.base,
					md:
						display === 'sm'
							? content?.product?.description?.p?.base
							: content?.product?.description?.p?.md,
				}}
				w='full'
				direction={'column'}
				gap={1}
				bg={content?.product?.description?.bg}
			>
				<Text
					{...content?.product?.description?.headerCss}
					fontSize={{
						base: `${content?.product?.description?.headerCss?.fontSize?.base}px`,
						md:
							display === 'sm'
								? `${content?.product?.description?.headerCss?.fontSize?.base}px`
								: `${content?.product?.description?.headerCss?.fontSize?.md}px`,
					}}
				>
					Description
				</Text>

				<Text
					{...content?.product?.description?.detailsCss}
					fontSize={{
						base: `${content?.product?.description?.detailsCss?.fontSize?.base}px`,
						md:
							display === 'sm'
								? `${content?.product?.description?.detailsCss?.fontSize?.base}px`
								: `${content?.product?.description?.detailsCss?.fontSize?.md}px`,
					}}
				>
					{singleProductData?.shortDescription}
				</Text>
			</Flex>
		</HoverContentContainer>
	);
};

export default MangoProductDescriptionSection;