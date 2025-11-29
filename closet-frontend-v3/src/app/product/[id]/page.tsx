import ProductPageComponent from '@/components/ProductPage/ProductPageComponent';
import { getContents } from '@/hooks/getContents';
import { getById } from '@/lib/ssr/getById';
import { getDocById } from '@/lib/ssr/getDocById';
import { Metadata } from 'next';
import PageLayout from '@/components/Layout/PageLayout';

export async function generateMetadata({ params }: any, parent: any): Promise<Metadata> {
	const { id } = params;

	const data = await getDocById('user-api/products/get/slug', id);
	const metaData = data?.meta;
	const previousImages = (await parent).openGraph?.images || [];

	return {
		title: `${data?.name} | Closet 24/7`,
		description: metaData?.description || data?.description,
		openGraph: {
			title: metaData?.title || data?.name,
			description: metaData?.description || data?.description,
			images: [data?.image, ...previousImages],
			type: 'website',
			locale: 'en-us',
			url: `https://closetbd.com`,
			siteName: `Closet 24/7`,
		},
	};
}

export default async function Home({ params }: any) {
	const paramVal = await params?.id;
	const [singleProduct, contents] = await Promise.all([
		getById({ path: 'user-api/products/get/slug', id: paramVal }),
		getContents(),
	]);

	return (
		<PageLayout contents={contents}>
			<ProductPageComponent singleProduct={singleProduct} />
		</PageLayout>
	);
}
