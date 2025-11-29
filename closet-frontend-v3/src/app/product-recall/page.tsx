import React, { FC } from 'react';
import { Box, Heading, Text, List, Stack } from '@chakra-ui/react';
import PageLayout from '@/components/Layout/PageLayout';
import { productRecallData } from '@/components/data/productRecallData';
import { getContents } from '@/hooks/getContents';

const ProductRecallPage = async () => {
	const contents = await getContents();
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
					{productRecallData?.title}
				</Heading>

				<Stack gap={8}>
					{productRecallData?.sections?.map((section, index) => (
						<Box key={index}>
							<Heading
								size='md'
								mb={2}>
								{section?.heading}
							</Heading>
							<Text mb={3}>{section?.content}</Text>
							{section?.points && section?.points?.length > 0 && (
								<List.Root
									pl={5}
									gap={2}>
									{section?.points?.map((point, i) => (
										<List.Item key={i}>{point}</List.Item>
									))}
								</List.Root>
							)}
						</Box>
					))}
				</Stack>
			</Box>
		</PageLayout>
	);
};

export default ProductRecallPage;
