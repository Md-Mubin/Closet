import React from 'react';
import { Flex, Text } from '@chakra-ui/react';
import { CiDeliveryTruck } from 'react-icons/ci';
import { PiPackageThin } from 'react-icons/pi';
import { useAppSelector } from '@/hooks';

const MangoShipping = ({ formData, selectShippingMethod }: any) => {
	const { display } = useAppSelector(state => state.builder);
	return (
		<>
			<Flex gap={{ base: 2, md: display === 'sm' ? 2 : 4 }} flexDir={{ base: 'row' }} w='full'>
				<Flex
					flexDir={'column'}
					justifyContent={'center'}
					alignItems={'center'}
					maxW={{ base: '50%', md: display === 'sm' ? '50%' : '300px' }}
					w='full'
					border='1px solid'
					borderColor={formData.shippingCost === 60 ? 'black' : '#ccc'}
					p={6}
					textAlign='center'
					cursor='pointer'
					onClick={() => selectShippingMethod('Inside Dhaka', 60)}
				>
					<PiPackageThin size={28} />
					<Text
						fontWeight='500'
						fontSize={{ base: '12px', md: display === 'sm' ? '12px' : '14px' }}
						mt='8px'
					>
						Inside dhaka delivery charge
					</Text>
					<Text>BDT 60</Text>
				</Flex>
				<Flex
					flexDir={'column'}
					justifyContent={'center'}
					alignItems={'center'}
					maxW={{ base: '50%', md: display === 'sm' ? '50%' : '300px' }}
					w='full'
					border='1px solid'
					borderColor={formData.shippingCost === 120 ? 'black' : 'gray.300'}
					p={6}
					textAlign='center'
					cursor='pointer'
					onClick={() => selectShippingMethod('Outside Dhaka', 120)}
				>
					<CiDeliveryTruck size={28} />
					<Text fontWeight='500' fontSize={{ base: '12px', md: display === 'sm' ? '12px' : '14px' }}>
						Outside dhaka delivery charge
					</Text>
					<Text>BDT 120</Text>
				</Flex>
			</Flex>
		</>
	);
};

export default MangoShipping;
