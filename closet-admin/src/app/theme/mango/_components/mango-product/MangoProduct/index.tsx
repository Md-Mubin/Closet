import { useGetAllQuery, useGetByIdQuery } from '@/components/library';
import { useAppSelector } from '@/hooks';
import { Flex, Grid } from '@chakra-ui/react';
import React, { FC } from 'react';
import MangoProductDescriptionSection from './MangoProductDescriptionSection';
import MangoProductDetailsSection from './MangoProductDetailsSection';
import MangoProductLargeImageSection from './MangoProductLargeImageSection';
import MangoProductSmallImageSection from './MangoProductSmallImageSection';
import MangoSimilarProductSection from './MangoSimilarProductSection';

type MangoProductProps = {
	content: any;
	basic: any;
	path: any;
	data: any;
	dataModel: any;
};

const MangoProduct: FC<MangoProductProps> = ({
	dataModel,
	content,
	path,
	data,
	basic,
}) => {
	const { display } = useAppSelector(state => state.builder);

	const {
		data: singleProductData,
		isError,
		isFetching: singleProductIsFetching,
	} = useGetByIdQuery({
		path: 'products',
		id: '67b6f189141d81ee7d31608f',
	});

	const {
		data: productData,
		isError: productIsError,
		isFetching: productIsFetching,
	} = useGetAllQuery({
		path: 'products',
		filters: { category_in: '67a99d965f2dba9179771ba7' },
	});

	return (
		<Flex direction={'column'}>
			<Grid
				templateColumns={{
					base: '1fr',
					md: display === 'sm' ? '1fr' : '3fr 2fr',
				}}
				h='100vh'
				position='relative'
			>
				{/* LEFT SECTION */}
				<MangoProductLargeImageSection
					singleProductData={singleProductData}
					display={display}
				/>
				<MangoProductSmallImageSection
					singleProductData={singleProductData}
					display={display}
				/>

				{/* RIGHT SECTION */}
				<MangoProductDetailsSection
					content={data?.content}
					path={path}
					basic={data?.basic}
					data={data}
					singleProductData={singleProductData}
					dataModel={dataModel}
				/>
			</Grid>

			<MangoProductDescriptionSection
				content={data?.content}
				path={path}
				basic={data?.basic}
				data={data}
				singleProductData={singleProductData}
			/>

			<MangoSimilarProductSection
				content={data?.content}
				path={path}
				basic={data?.basic}
				data={data}
				display={display}
				productData={productData}
			/>
		</Flex>
	);
};

export default MangoProduct;
