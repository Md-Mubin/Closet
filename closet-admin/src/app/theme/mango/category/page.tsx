'use client';
import { EditorLayoutSuspense } from '@/components/library';
import { useGetContentQuery } from '@/components/library/store/services/contentApi';
import React, { FC } from 'react';
import {
	headerDataModel,
	MangoBottomFooter,
	mangoBottomFooterDataModel,
	MangoCategory,
	mangoCategoryDataModel,
	MangoFooter,
	mangoFooterDataModel,
	MangoHeader,
	mangoSidebarData,
} from '../_components';

type CategoryIdPageProps = {};

const CategoryIdPage: FC<CategoryIdPageProps> = ({}) => {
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
			<MangoCategory
				content={data?.content}
				path='mango'
				basic={data?.basic}
				data={data}
				dataModel={mangoCategoryDataModel}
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

export default CategoryIdPage;
