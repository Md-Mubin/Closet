'use client';
import React from 'react';
import { Box, Text } from '@chakra-ui/react';
import Marquee from 'react-fast-marquee';
import getContentBySlug from '@/hooks/getContentBySlug';

const MarqueeBar = ({ contents }: any) => {
	const data = getContentBySlug(contents, 'marquee');

	return (
		<Box
			background='linear-gradient(to right, #f37171, #d25ad3, #a286dd, #41cffd)'
			color='white'
			textAlign='center'
			py='6px'
			fontSize='sm'
			fontWeight='400'
			position='fixed'
			top={0}
			left={0}
			w='100%'
			zIndex={1002}>
			<Marquee speed={100}>
				{data?.list?.map((message: any, index: any) => (
					<Text
						key={index}
						letterSpacing='0.5px'
						ml={index > 0 ? 60 : 0}>
						{message}
					</Text>
				))}
			</Marquee>
		</Box>
	);
};

export default MarqueeBar;
