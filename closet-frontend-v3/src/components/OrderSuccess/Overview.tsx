import React from 'react';
import { Box, Text } from '@chakra-ui/react';
import { orderSuccessStyles } from './orderSuccessStyles';

const Overview = ({ data }: { data: any }) => {
	return (
		<Box
			{...orderSuccessStyles.infoCard}
			cursor='pointer'
			_hover={{ bg: 'gray.50' }}
			transition='all 0.2s'>
			<Text
				{...orderSuccessStyles.infoText}
				mb={2}>
				Order Number
			</Text>
			<Text
				{...orderSuccessStyles.orderNumber}
				color='black'>
				# {data?.invoice || data?._id}
			</Text>
		</Box>
	);
};

export default Overview;
