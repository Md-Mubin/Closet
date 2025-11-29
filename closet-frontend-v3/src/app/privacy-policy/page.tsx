import React from 'react';
import { Box, Heading, Stack } from '@chakra-ui/react';
import PageLayout from '@/components/Layout/PageLayout';
import { getContents } from '@/hooks/getContents';
import getContentBySlug from '@/hooks/getContentBySlug';
import { getDocById } from '@/lib/ssr/getDocById';
import { Metadata } from 'next';

export async function generateMetadata({ params }: any, parent: any): Promise<Metadata> {
	const data = await getDocById('user-api/seo/get/slug', 'privacy-policy');

	const previousImages = (await parent).openGraph?.images || [];

	return {
		title: `${data?.title}` || 'Privacy Policy | Closet 24/7',
		description: data?.description,
		openGraph: {
			title: data?.title || 'Privacy Policy | Closet 24/7',
			description: data?.description,
			images: [data?.image, ...previousImages],
			type: 'website',
			locale: 'en-us',
			url: `https://closetbd.com`,
			siteName: `Closet 24/7`,
		},
	};
}

const AboutUsPage = async () => {
	const [contents] = await Promise.all([getContents()]);
	const data = getContentBySlug(contents, 'privacy-policy');
	return (
		<PageLayout contents={contents}>
			<Box
				maxW='4xl'
				mx='auto'
				px={6}
				py={10}>
				<Heading
					mb={6}
					size='2xl'
					textAlign='center'>
					{data?.content}
				</Heading>

				<Stack gap={8}>
					<Box
						data-quill-content
						dangerouslySetInnerHTML={{ __html: data?.richContent || '' }}
					/>
				</Stack>
			</Box>
		</PageLayout>
	);
};

export default AboutUsPage;
