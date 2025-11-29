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
	MangoRegister,
	mangoRegisterDataModel,
	mangoSidebarData,
	MangoSocialContact,
	socialContactDataModel,
} from '../../_components';

type MangoRegisterPageProps = {};

const MangoRegisterPage: NextPage<MangoRegisterPageProps> = ({}) => {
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
			<MangoRegister
				content={data?.content}
				path='mango'
				basic={data?.basic}
				data={data}
				dataModel={mangoRegisterDataModel}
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

export default MangoRegisterPage;
