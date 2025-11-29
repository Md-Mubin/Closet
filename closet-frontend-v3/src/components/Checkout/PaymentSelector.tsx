import React from 'react';
import { Box, Center, Flex, Text, TextProps } from '@chakra-ui/react';
import { useState } from 'react';

const PaymentSelector = () => {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<Flex
			py={0}
			gap={3}
			justifyContent={'center'}>
			<Center
				{...payWithButtons}
				w='full'>
				<Text
					textAlign='center'
					fontSize='sm'
					fontWeight={600}>
					Cash On Delivery (Advance 150TK)
				</Text>
			</Center>

			<Center {...payWithButtons}>
				<Text
					textAlign='center'
					fontSize='sm'
					fontWeight={600}>
					Pay With Bkash
				</Text>
			</Center>
		</Flex>
	);
};

const payWithButtons: any = {
	w: 'full',
	border: '1px solid #00000033',
	_hover: { borderColor: '#000000' },
	transition: { borderColor: '0.1s' },
	p: 3,
	bg: 'white',
	cursor: 'pointer',
};

export default PaymentSelector;
