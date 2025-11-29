import HomepageComponent from '@/components/HomePage/HomepageComponent';
import { getContents } from '@/hooks/getContents';
import { getAllCollection } from '@/lib/ssr/getAllCollection';
import { getBanners } from '@/lib/ssr/getBanners';
import { getCategory } from '@/lib/ssr/getCategory';
import { getCollection } from '@/lib/ssr/getCollection';
import { getDocById } from '@/lib/ssr/getDocById';
import { getHomeCategories } from '@/lib/ssr/getHomeCategories';

import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
	const data = await getDocById('user-api/seo/get/slug', 'home');

	return {
		title: `${data?.title}` || 'Home | Closet 24/7',
		description: data?.description,
		openGraph: {
			title: data?.title || 'Home || Closet 24/7',
			description: data?.description,
			images: [data?.image],
			type: 'website',
			locale: 'en-us',
			url: `https://closetbd.com`,
			siteName: `Closet 24/7`,
		},
	};
}

export default async function Home() {
	const [category, collection, banner, contents, homeCategories] =
		await Promise.all([
			getCategory(),
			getAllCollection(),
			getBanners(),
			getContents(),
			getHomeCategories(),
		]);

	const categoryData = category?.doc;
	const collectionData = collection?.doc;
	const bannerData = banner?.doc;

	return (
		<HomepageComponent
			bannerData={bannerData}
			collectionData={collectionData}
			categoryData={categoryData}
			contents={contents}
			homeCategories={homeCategories?.doc}
		/>
	);
}
