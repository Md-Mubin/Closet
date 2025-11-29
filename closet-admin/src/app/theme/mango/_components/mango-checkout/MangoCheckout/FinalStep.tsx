import { Box, Center, Flex, Icon, Text } from '@chakra-ui/react';
import React from 'react';
import { IoCheckmarkDoneCircleOutline } from 'react-icons/io5';

const FinalStep = () => {
	return (
		<Flex flexDir={'column'} alignItems={'center'} gap={4}>
			<Icon
				as={IoCheckmarkDoneCircleOutline}
				w='100px'
				h='100px'
				color='#444'
			/>
			<Box
				mx='auto'
				w={{ base: '100%', md: '550px', lg: '640px' }}
				border='1px solid'
				py='4rem'
				px={{ base: '1rem', md: '0' }}
				borderColor='#ccc'
			>
				<Flex w='full' justify='center' align='center' flexDir={'column'}>
					<Text
						textAlign={'center'}
						fontWeight={'500'}
						fontSize={{ base: '20px', md: '24px' }}
						// bg='red'
					>
						Order has been placed successfully
					</Text>
					<Text
						textAlign={'center'}
						maxW={'500px'}
						color={'#444'}
						pt='8px'
						fontSize={{ base: '14px', md: '16px' }}
					>
						Thank you for your order! Your order has been placed successfully,
						and we&apos;re preparing it for shipment. We&apos;ll notify you once
						it&apos;s on its way. If you have any questions, feel free to
						contact us!
					</Text>
				</Flex>
			</Box>
		</Flex>
	);
};

export default FinalStep;
