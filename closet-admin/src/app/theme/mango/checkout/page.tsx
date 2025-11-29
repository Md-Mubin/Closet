'use client';
import { EditorLayoutSuspense } from '@/components/library';
import { useGetContentQuery } from '@/components/library/store/services/contentApi';
import { NextPage } from 'next';
import React from 'react';
import {
	headerDataModel,
	MangoBottomFooter,
	mangoBottomFooterDataModel,
	MangoFooter,
	mangoFooterDataModel,
	MangoHeader,
	mangoSidebarData,
} from '../_components';
import {
	MangoCheckout,
	mangoCheckoutDataModel,
} from '../_components/mango-checkout';

type MangoCheckoutPageProps = {};
// git deploy
const MangoCheckoutPage: NextPage<MangoCheckoutPageProps> = ({}) => {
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
			<MangoCheckout
				content={data?.content}
				path='mango'
				basic={data?.basic}
				data={data}
				dataModel={mangoCheckoutDataModel}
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

export default MangoCheckoutPage;
