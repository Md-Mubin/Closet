import { Box, Text } from '@chakra-ui/react';
import React from 'react';

const CashDeliverySelection = ({ paymentMethod, handlePayment }: any) => {
	return (
		<>
			<Box
				textTransform={'uppercase'}
				py='18px'
				pl={4}
				fontSize={'14px'}
				cursor={'pointer'}
				// border={"1px solid #ccc"}

				border={
					paymentMethod === 'cash on delivery'
						? '1px solid #313030'
						: `1px solid #ccc`
				}
				_hover={{
					borderColor: 'black',
				}}
				transition={'all 0.2s ease-in-out'}
				onClick={() => handlePayment('cash on delivery')}
			>
				<Text fontWeight={'500'} color='black'>
					Cash on delivery
				</Text>
			</Box>
		</>
	);
};

export default CashDeliverySelection;
