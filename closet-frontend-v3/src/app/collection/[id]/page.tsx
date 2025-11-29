import CategoryPageComponent from '@/components/Category/CategoryPageComponent';
import { getById } from '@/lib/ssr/getById';
import { Metadata } from 'next';
import { getContents } from '@/hooks/getContents';

export async function generateMetadata({ params }: any, parent: any): Promise<Metadata> {
	const { id: categoryId } = params;

	// Fetch single category data
	const singleCategoryData = await getById({
		path: 'user-api/collections/get/slug',
		id: categoryId,
	});

	const metaData = singleCategoryData?.meta;
	const previousImages = (await parent).openGraph?.images || [];

	return {
		title: `${metaData?.title || singleCategoryData?.name} | Closet`,
		description: metaData?.description || singleCategoryData?.description,
		openGraph: {
			title: metaData?.title || singleCategoryData?.name,
			description: metaData?.description || singleCategoryData?.description,
			images: [singleCategoryData?.image, ...previousImages],
			type: 'website',
			locale: 'en-us',
			url: `https://closetbd.com`,
			siteName: `Closet`,
		},
	};
}

export default async function Category({ params }: any) {
	const { id: categoryId } = params;
	// Fetch single category data
	const singleCategoryData = await getById({
		path: 'user-api/collections/get/slug',
		id: categoryId,
	});
	// Fetch all products under this category using the category id

	const contents = await getContents();


	return (
		<CategoryPageComponent
			singleCategoryData={singleCategoryData}
			categoryProducts={[]}
			contents={contents}
		/>
	);
}

