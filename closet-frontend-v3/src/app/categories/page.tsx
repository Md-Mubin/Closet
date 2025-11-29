import CategoriesPageComponent from '../../components/Category/CategoriesPageComponent';
import { getContents } from '@/hooks/getContents';
import { getDocById } from '@/lib/ssr/getDocById';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
	const data = await getDocById('user-api/seo/get/slug', 'categories');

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

export default async function CategoriesPage() {
	const [contents] = await Promise.all([getContents()]);

	return <CategoriesPageComponent contents={contents} />;
}

