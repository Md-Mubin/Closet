'use client';
import { EditorLayoutSuspense } from '@/components/library';
import { NextPage } from 'next';
import React from 'react';
import {
	headerDataModel,
	MangoBottomFooter,
	mangoBottomFooterDataModel,
	MangoContact,
	mangoContactDataModel,
	MangoFooter,
	mangoFooterDataModel,
	MangoHeader,
	MangoProduct,
	mangoProductDataModel,
	mangoSidebarData,
	MangoSocialContact,
	socialContactDataModel,
} from '../_components';
import { useGetContentQuery } from '@/components/library/store/services/contentApi';

type SingleProductPageProps = {};

const SingleProductPage: NextPage<SingleProductPageProps> = ({}) => {
	const { data, isLoading, isSuccess, isFetching } = useGetContentQuery({
		path: 'mango',
	});

	return (
		<EditorLayoutSuspense
			data={data}
			sidebarData={mangoSidebarData}
			isLoading={isLoading || !data}
			path='/home-content'
			title='Home Content'
			position='relative'
			w='100%'
			gap={0}
		>
			<MangoHeader
				content={data?.content}
				path='mango'
				basic={data?.basic}
				data={data}
				dataModel={headerDataModel}
			/>
			<MangoProduct
				content={data?.content}
				path='mango'
				basic={data?.basic}
				data={data}
				dataModel={mangoProductDataModel}
			/>
			<MangoContact
				content={data?.content}
				path='mango'
				basic={data?.basic}
				data={data}
				dataModel={mangoContactDataModel}
			/>
			<MangoSocialContact
				content={data?.content}
				path='mango'
				basic={data?.basic}
				data={data}
				dataModel={socialContactDataModel}
			/>
			<MangoFooter
				content={data?.content}
				path='mango'
				basic={data?.basic}
				data={data}
				dataModel={mangoFooterDataModel}
			/>
			<MangoBottomFooter
				content={data?.content}
				path='mango'
				basic={data?.basic}
				data={data}
				dataModel={mangoBottomFooterDataModel}
			/>
		</EditorLayoutSuspense>
	);
};

export default SingleProductPage;
