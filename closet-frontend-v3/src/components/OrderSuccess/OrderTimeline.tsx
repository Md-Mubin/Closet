import React from 'react';
import { Box, Text } from '@chakra-ui/react';
import { orderSuccessStyles } from './orderSuccessStyles';

const OrderTimeline = ({ data }: { data: any }) => {
	return (
		<Box
			{...orderSuccessStyles.infoCard}
			w='full'>
			<Text {...orderSuccessStyles.sectionHeading}>Order Progress</Text>
			<Box {...orderSuccessStyles.timelineContainer}>
				{['Order Confirmed', 'Processing', 'Shipped', 'Delivered'].map((step, i) => (
					<Box
						key={i}
						{...orderSuccessStyles.timelineItem}>
						<Box
							{...orderSuccessStyles.timelineDot}
							bg={i === 0 ? 'blue.500' : 'gray.200'}
							borderColor={i === 0 ? 'blue.600' : 'gray.300'}
						/>
						{i < 3 && <Box {...orderSuccessStyles.timelineLine} />}
						<Text
							fontSize='sm'
							color={i === 0 ? 'gray.900' : 'gray.600'}>
							{step}
						</Text>
					</Box>
				))}
			</Box>
		</Box>
	);
};

export default OrderTimeline;
