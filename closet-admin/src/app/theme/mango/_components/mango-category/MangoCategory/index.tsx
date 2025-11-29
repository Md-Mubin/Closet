import { HoverContentContainer, useGetAllQuery } from '@/components/library';
import { useAppSelector } from '@/hooks';
import {  Flex, Grid, } from '@chakra-ui/react';
import React, { FC } from 'react';
import MangoProductCard from './MangoProductCard';
import MangoProductCardSmall from './MangoProductCardSmall';

type MangoCategoryProps = {
	content: any;
	basic: any;
	path: any;
	data: any;
	dataModel: any;
};

const MangoCategory: FC<MangoCategoryProps> = ({
	dataModel,
	content,
	path,
	data,
	basic,
}) => {
	const { display } = useAppSelector(state => state.builder);
	const {
		data: productData,
		isError,
		isFetching: productIsFetching,
	} = useGetAllQuery({
		path: 'products',
		// filters: { category_in: '67a99d965f2dba9179771ba7' },
	});
	return (
		<HoverContentContainer
			title='Category Section'
			data={content}
			bg={data?.basic?.bgColor}
			dataModel={dataModel}
			path={path}
			section={true}
		>
			<Flex display={{ base: 'none', md: display === 'sm' ? 'none' : 'block' }} w='full'>
				<Grid
					templateColumns={{
						base: '1fr 1fr ',
						md: display === 'sm' ? '1fr 1fr' : '1fr 1fr 1fr 1fr',
					}}
					bg={content?.category?.bg}
					gap={'1px'}
				>
					{productData &&
						productData?.doc?.map((item: any, index: number) => (
							<MangoProductCard
								key={index}
								item={item}
								data={data}
								path={path}
								content={content}
								dataModel={dataModel}
							/>
						))}
				</Grid>
			</Flex>
			<Flex display={{ base: 'block', md: display === 'sm' ? 'block' : 'none' }} w='full'>
				<Grid
					templateColumns={{
						base: '1fr 1fr ',
						md: display === 'sm' ? '1fr 1fr' : '1fr 1fr 1fr 1fr',
					}}
					bg={content?.category?.bg}
					gap={'1px'}
				>
					{productData &&
						productData?.doc?.map((item: any, index: number) => (
							<MangoProductCardSmall
								key={index}
								item={item}
								data={data}
								path={path}
								content={content}
								dataModel={dataModel}
							/>
						))}
				</Grid>
			</Flex>
		</HoverContentContainer>
	);
};

export default MangoCategory;
