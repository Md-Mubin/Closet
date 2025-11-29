import React from 'react';
import { Box, HStack, Text } from '@chakra-ui/react';
import Link from 'next/link';

type DataType = {
	title: string;
	href?: string;
};

const Breadcrumb = ({ data }: { data: DataType[] }) => {
	return (
		<Box
			py={4}
			pt={0}>
			<HStack
				gap={2}
				fontSize='xs'
				color='gray.600'>
				{data?.map((item: DataType, index: number) => (
					<React.Fragment key={index}>
						{item?.href ? (
							<Link href={item?.href || '#'}>
								<Text
									_hover={{ color: 'black' }}
									cursor='pointer'>
									{item?.title}
								</Text>
							</Link>
						) : (
							<Text
								_hover={{ color: 'black' }}
								cursor='pointer'>
								{item?.title}
							</Text>
						)}
						{index < data.length - 1 && <Text>/</Text>}
					</React.Fragment>
				))}
			</HStack>
		</Box>
	);
};

export default Breadcrumb;
