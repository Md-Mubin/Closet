import {
	generateButtonModel,
	generateTextModel,
	HoverContentContainer,
} from '@/components/library';
import { useAppSelector } from '@/hooks';
import { Button, Flex, Grid, Text } from '@chakra-ui/react';
import React, { FC } from 'react';
import { FaRegHeart } from 'react-icons/fa';

type MangoProductDetailsSectionProps = {
	content: any;
	basic: any;
	path: any;
	data: any;
	dataModel: any;
	singleProductData: any;
};

const categoryNameDataModel = [
	...generateTextModel('product.catTitleCss', 'Category Title Style'),
];
const productNameDataModel = [
	...generateTextModel('product.titleCss', 'Product Title Style'),
];
const priceNameDataModel = [
	...generateTextModel('product.priceTitleCss', 'Price Title Style'),
];
const sizeLabelDataModel = [
	...generateTextModel('product.sizeLabelTitleCss', 'Size Label Style'),
];
const sizeItemDataModel = [
	...generateTextModel('product.sizeItemTitleCss', 'Size Item Style'),
];
const addButtonDataModel = [
	...generateButtonModel('product.button', 'Add Button Style'),
];

const MangoProductDetailsSection: FC<MangoProductDetailsSectionProps> = ({
	dataModel,
	content,
	path,
	data,
	basic,
	singleProductData,
}) => {
	const { display } = useAppSelector(state => state.builder);
	console.log('single pro cs:', content?.contact);
	return (
		<HoverContentContainer
			title='Product Section'
			data={content}
			bg={data?.basic?.bgColor}
			dataModel={dataModel}
			path={path}
			section={true}
		>
			<Flex
				direction={'column'}
				p={{
					base: content?.product?.p?.base,
					md:
						display === 'sm'
							? content?.product?.p?.base
							: content?.product?.p?.md,
				}}
				gap={8}
				bg={content?.product?.bg}
			>
				<Flex direction={'column'} gap={1} w='full'>
					<Flex>
						<Flex>
							<HoverContentContainer
								component={true}
								type={'content'}
								path={path}
								title='Title'
								data={content}
								dataModel={categoryNameDataModel}
							>
								<Text
									{...content?.product?.catTitleCss}
									fontSize={{
										base: `${content?.product?.catTitleCss?.fontSize?.base}px`,
										md:
											display === 'sm'
												? `${content?.product?.catTitleCss?.fontSize?.base}px`
												: `${content?.product?.catTitleCss?.fontSize?.md}px`,
									}}
								>
									{singleProductData?.category?.name}
								</Text>
							</HoverContentContainer>
						</Flex>
					</Flex>

					<Flex>
						<Flex>
							<HoverContentContainer
								component={true}
								type={'content'}
								path={path}
								title='Title'
								data={content}
								dataModel={productNameDataModel}
							>
								<Text
									{...content?.product?.titleCss}
									fontSize={{
										base: `${content?.product?.titleCss?.fontSize?.base}px`,
										md:
											display === 'sm'
												? `${content?.product?.titleCss?.fontSize?.base}px`
												: `${content?.product?.titleCss?.fontSize?.md}px`,
									}}
									textTransform={'uppercase'}
								>
									{singleProductData?.name}
								</Text>
							</HoverContentContainer>
						</Flex>
					</Flex>

					<Flex>
						<Flex>
							<HoverContentContainer
								component={true}
								type={'content'}
								path={path}
								title='Title'
								data={content}
								dataModel={priceNameDataModel}
							>
								<Text
									{...content?.product?.priceTitleCss}
									fontSize={{
										base: `${content?.product?.priceTitleCss?.fontSize?.base}px`,
										md:
											display === 'sm'
												? `${content?.product?.priceTitleCss?.fontSize?.base}px`
												: `${content?.product?.priceTitleCss?.fontSize?.md}px`,
									}}
								>
									BDT {singleProductData?.price}
								</Text>
							</HoverContentContainer>
						</Flex>
					</Flex>
				</Flex>

				<Flex direction={'column'}>
					<Flex>
						<Flex>
							<HoverContentContainer
								component={true}
								type={'content'}
								path={path}
								title='Title'
								data={content}
								dataModel={sizeLabelDataModel}
							>
								<Text
									{...content?.product?.sizeLabelTitleCss}
									fontSize={{
										base: `${content?.product?.sizeLabelTitleCss?.fontSize?.base}px`,
										md:
											display === 'sm'
												? `${content?.product?.sizeLabelTitleCss?.fontSize?.base}px`
												: `${content?.product?.sizeLabelTitleCss?.fontSize?.md}px`,
									}}
								>
									Sizes:
								</Text>
							</HoverContentContainer>
						</Flex>
					</Flex>

					<Flex>
						<Flex>
							<HoverContentContainer
								component={true}
								type={'content'}
								path={path}
								title='Title'
								data={content}
								dataModel={sizeItemDataModel}
							>
								{/* {singleProductData?.variations?.map(
									(variation: any, index: number) => (
										<Text
											{...content?.product?.sizeItemTitleCss}
											fontSize={{
												base: `${content?.product?.sizeItemTitleCss?.fontSize?.base}px`,
												md:
													display === 'sm'
														? `${content?.product?.sizeItemTitleCss?.fontSize?.base}px`
														: `${content?.product?.sizeItemTitleCss?.fontSize?.md}px`,
											}}
											key={index}
										>
											{variation?.name}
										</Text>
									)
								)} */}

								{Array.from(
									new Set(
										singleProductData?.variations?.map(
											(variation: any) =>
												variation?.name?.toUpperCase().split('-')[0]
										)
									)
								).map((name: any, index) => (
									<Text
										{...content?.product?.sizeItemTitleCss}
										fontSize={{
											base: `${content?.product?.sizeItemTitleCss?.fontSize?.base}px`,
											md:
												display === 'sm'
													? `${content?.product?.sizeItemTitleCss?.fontSize?.base}px`
													: `${content?.product?.sizeItemTitleCss?.fontSize?.md}px`,
										}}
										key={index}
									>
										{name}
									</Text>
								))}
							</HoverContentContainer>
						</Flex>
					</Flex>
				</Flex>

				<Flex direction={'column'} gap={2}>
					<Grid templateColumns={'7fr 1fr'} gap={2}>
						<HoverContentContainer
							component={true}
							type={'content'}
							path={path}
							title='Title'
							data={content}
							dataModel={addButtonDataModel}
						>
							<Button {...content?.product?.button}>
								{content?.product?.button?.children}
							</Button>
						</HoverContentContainer>

						<Button {...content?.product?.button}>
							<FaRegHeart size={20} />
						</Button>
					</Grid>
				</Flex>
			</Flex>
		</HoverContentContainer>
	);
};

export default MangoProductDetailsSection;
