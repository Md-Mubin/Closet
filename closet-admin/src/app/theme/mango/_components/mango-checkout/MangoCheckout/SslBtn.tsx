import { Button } from '@chakra-ui/react';
import React from 'react';

const SslBtn = ({ paymentMethod, handlePayment }: any) => {
	return (
		<>
			<Button
				// border="1px solid #ccc"
				bg='white'
				color='black'
				w='full'
				borderRadius={'0'}
				py={8}
				textAlign='left'
				justifyContent='flex-start'
				fontSize={'14px'}
				_hover={{
					borderColor: 'black',
				}}
				transition={'all 0.2s ease-in-out'}
				border={
					paymentMethod === 'sslcommerz'
						? '1px solid #313030'
						: '1px solid #ccc'
				}
				onClick={() => handlePayment('sslcommerz')}
			>
				SSLCOMMERZ
			</Button>
		</>
	);
};

export default SslBtn;
