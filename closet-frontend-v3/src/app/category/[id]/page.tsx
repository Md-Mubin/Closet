import CatPageComponent from '@/components/Category/CatPageComponent';
import { getContents } from '@/hooks/getContents';
import { getById } from '@/lib/ssr/getById';
import { Metadata } from 'next';

export async function generateMetadata({ params }: any, parent: any): Promise<Metadata> {
	const id = await params?.id;

	// Fetch single category data
	const singleCategoryData = await getById({
		path: 'user-api/categories/get/slug',
		id: id,
	});
	const metaData = singleCategoryData?.meta;
	const previousImages = (await parent).openGraph?.images || [];

	return {
		title: `${metaData?.title || singleCategoryData?.name} | Closet 24/7`,
		description: metaData?.description || singleCategoryData?.description,
		openGraph: {
			title: metaData?.title || singleCategoryData?.name,
			description: metaData?.description || singleCategoryData?.description,
			images: [singleCategoryData?.image, ...previousImages],
			type: 'website',
			locale: 'en-us',
			url: `https://closetbd.com`,
			siteName: `Closet 24/7`,
		},
	};
}

export default async function Category({ params }: any) {
	const id = await params?.id;

	// Run all requests in parallel
	const [singleCategoryData, contents] = await Promise.all([
		getById({
			path: 'user-api/categories/get/slug',
			id: id,
		}),
		getContents(),
	]);

	return (
		<CatPageComponent
			singleCategoryData={singleCategoryData}
			categoryProducts={[]}
			contents={contents}
		/>
	);
}
