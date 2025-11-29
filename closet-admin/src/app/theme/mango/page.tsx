'use client';
import { EditorLayoutSuspense } from '@/components/library';
import { useGetContentQuery } from '@/components/library/store/services/contentApi';
import { NextPage } from 'next';
import React from 'react';
import {
	headerDataModel,
	mangoSidebarData,
	MangoTopBanner,
	topBannerContainerModel,
	MangoHeader,
	MangoHero,
	mangoHeroDataModel,
	MangoGridBanner1,
	MangoGridBanner1DataModel,
	MangoGridBanner2,
	MangoGridBanner2DataModel,
	MangoGridBanner3,
	MangoGridBanner3DataModel,
	MangoGridBanner4,
	MangoGridBanner4DataModel,
	MangoHomeBanner1,
	mangoHomeBannerDataModel1,
	MangoHomeBanner2,
	mangoHomeBannerDataModel2,
	MangoHomeBanner3,
	mangoHomeBannerDataModel3,
	MangoHomeBanner4,
	mangoHomeBannerDataModel4,
	MangoAbout,
	mangoAboutDataModel,
	MangoFooter,
	mangoFooterDataModel,
	MangoBottomFooter,
	mangoBottomFooterDataModel,
	mangoContactDataModel,
	MangoContact,
	MangoSocialContact,
	socialContactDataModel,
	MangoAboutTwo,
	mangoAboutTwoDataModel,
} from './_components';
import { Grid } from '@chakra-ui/react';

type MangoContentPageProps = {};

const MangoContentPage: NextPage<MangoContentPageProps> = ({}) => {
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
			<MangoTopBanner
				content={data?.content}
				path='mango'
				basic={data?.basic}
				data={data}
				dataModel={topBannerContainerModel}
			/>
			<MangoHero
				content={data?.content}
				path='mango'
				basic={data?.basic}
				data={data}
				dataModel={mangoHeroDataModel}
			/>
			<Grid templateColumns={{ base: 'repeat(1, 1fr)', md: 'repeat(2, 1fr)' }}>
				<MangoGridBanner1
					content={data?.content}
					path='mango'
					basic={data?.basic}
					data={data}
					dataModel={MangoGridBanner1DataModel}
				/>
				<MangoGridBanner2
					content={data?.content}
					path='mango'
					basic={data?.basic}
					data={data}
					dataModel={MangoGridBanner2DataModel}
				/>
				<MangoGridBanner3
					content={data?.content}
					path='mango'
					basic={data?.basic}
					data={data}
					dataModel={MangoGridBanner3DataModel}
				/>
				<MangoGridBanner4
					content={data?.content}
					path='mango'
					basic={data?.basic}
					data={data}
					dataModel={MangoGridBanner4DataModel}
				/>
			</Grid>
			<MangoHomeBanner1
				content={data?.content}
				path='mango'
				basic={data?.basic}
				data={data}
				dataModel={mangoHomeBannerDataModel1}
			/>
			<MangoHomeBanner2
				content={data?.content}
				path='mango'
				basic={data?.basic}
				data={data}
				dataModel={mangoHomeBannerDataModel2}
			/>
			<MangoHomeBanner3
				content={data?.content}
				path='mango'
				basic={data?.basic}
				data={data}
				dataModel={mangoHomeBannerDataModel3}
			/>
			<MangoHomeBanner4
				content={data?.content}
				path='mango'
				basic={data?.basic}
				data={data}
				dataModel={mangoHomeBannerDataModel4}
			/>
			<MangoAbout
				content={data?.content}
				path='mango'
				basic={data?.basic}
				data={data}
				dataModel={mangoAboutDataModel}
			/>
			<MangoAboutTwo
				content={data?.content}
				path='mango'
				basic={data?.basic}
				data={data}
				dataModel={mangoAboutTwoDataModel}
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

export default MangoContentPage;
