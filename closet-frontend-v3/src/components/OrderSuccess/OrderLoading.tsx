import React from 'react';
import { Box, Text, VStack, Spinner } from '@chakra-ui/react';
import { orderSuccessStyles } from './orderSuccessStyles';

const OrderLoading = () => {
	return (
		<Box {...orderSuccessStyles.pageContainer}>
			<Box {...orderSuccessStyles.mainContainer}>
				<VStack
					gap={6}
					w='full'
					py={20}>
					<Spinner
						size='xl'
						color='black'
					/>
					<Text
						color='gray.600'
						_dark={{ color: 'gray.400' }}>
						Loading order details...
					</Text>
				</VStack>
			</Box>
		</Box>
	);
};

export default OrderLoading;
