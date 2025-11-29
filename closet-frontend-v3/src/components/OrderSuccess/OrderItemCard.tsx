import React from 'react';
import { HStack, Image, Text, VStack } from '@chakra-ui/react';
import { orderSuccessStyles } from './orderSuccessStyles';

const OrderItemCart = ({ item }: { item: any }) => {
	return (
		<HStack
			{...container}
			_notLast={{
				borderBottom: '1px solid',
				borderColor: 'gray.200',
			}}>
			<Image
				src={item?.image || '/placeholder-image.jpg'}
				alt={item?.name || 'Product'}
				{...orderSuccessStyles.orderImage}
			/>
			<VStack
				alignItems='start'
				gap={1}
				flex={1}>
				<Text {...bigText}>{item?.name || 'Product'}</Text>
				{/* <HStack gap={2}>
					{item?.size && <Text {...smallText}>Size: {item?.size}</Text>}
					{item?.color && <Text {...smallText}>Color: {item?.color}</Text>}
				</HStack> */}
				<Text {...smallText}>{item?.variantName || item?.variantName}</Text>

				<Text {...smallText}>Qty: {item?.qty || item?.quantity || 1}</Text>
			</VStack>
			<Text {...bigText}>
				৳
				{((item?.unitPrice || item?.price || 0) * (item?.qty || item?.quantity || 1))
					?.toFixed(2)
					?.toLocaleString()}
			</Text>
		</HStack>
	);
};

const container: any = {
	gap: 3,
	align: 'center',
	mb: 2,

	// _hover: { bg: 'gray.50' },
	py: 2,
	pr: 2,
	pb: 4,
	// transition: 'all 0.2s',
};

const smallText: any = {
	fontSize: 'xs',
	color: 'gray.600',
};

const bigText: any = {
	fontSize: 'sm',
	fontWeight: '500',
	color: 'gray.900',
};

export default OrderItemCart;
