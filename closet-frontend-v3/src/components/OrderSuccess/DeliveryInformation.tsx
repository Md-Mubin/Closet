import React from 'react';
import { Box, Text, VStack, HStack, Badge } from '@chakra-ui/react';
import { Home, Truck, Package } from 'lucide-react';
import { orderSuccessStyles } from './orderSuccessStyles';

const DeliveryInformation = ({ data }: { data: any }) => {
	return (
		<Box
			{...orderSuccessStyles.infoCard}
			w='full'>
			<Text {...orderSuccessStyles.sectionHeading}>Delivery Information</Text>

			<VStack
				alignItems='start'
				gap={3}>
				<HStack gap={3}>
					<Home
						size={16}
						color='#4A5568'
					/>
					<VStack
						alignItems='start'
						gap={0}>
						<Text {...orderSuccessStyles.darkTextCss}>{data?.shippingAddress?.name}</Text>
						<Text {...orderSuccessStyles.textCss}>{JSON.stringify(data?.address?.address)}</Text>
					</VStack>
				</HStack>

				<HStack gap={3}>
					<Truck
						size={16}
						color='#4A5568'
					/>
					<VStack
						alignItems='start'
						gap={0}>
						<Text {...orderSuccessStyles.darkTextCss}>Estimated Delivery</Text>
						<Text {...orderSuccessStyles.textCss}>3-5 business days</Text>
					</VStack>
				</HStack>

				<HStack gap={3}>
					<Package
						size={16}
						color='#4A5568'
					/>
					<VStack
						alignItems='start'
						gap={0}>
						<Text {...orderSuccessStyles.darkTextCss}>Status</Text>
						<Badge {...orderSuccessStyles.statusBadge}>
							{data?.status?.charAt(0)?.toUpperCase() + data?.status?.slice(1) || 'Order Confirmed'}
						</Badge>
					</VStack>
				</HStack>
			</VStack>
		</Box>
	);
};

export default DeliveryInformation;
