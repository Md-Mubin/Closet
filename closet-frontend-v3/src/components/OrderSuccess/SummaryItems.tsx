import React from 'react';
import { Box, Flex, Text, VStack, Separator } from '@chakra-ui/react';
import { orderSuccessStyles as style } from './orderSuccessStyles';
import OrderItemCart from './OrderItemCard';

const SummaryItems = ({ data }: { data: any }) => {
	return (
		<Box
			{...style.orderSummaryCard}
			w='full'>
			<Text {...style.sectionHeading}>Order Summary</Text>

			{data?.items && data?.items?.length > 0 ? (
				data?.items?.map((item: any, index: number) => (
					<OrderItemCart
						key={index}
						item={item}
					/>
				))
			) : (
				<Text
					{...style.textCss}
					textAlign='center'
					py={4}>
					No items in this order
				</Text>
			)}

			{/* <Separator my={4} /> */}

			<VStack
				gap={2}
				py={2}
				alignItems='stretch'>
				<Flex {...style.flexBetween}>
					<Text {...style.textCss}>Subtotal</Text>
					<Text {...style.textCss}>৳{data?.subTotal?.toFixed(2)?.toLocaleString()}</Text>
				</Flex>
				<Flex {...style.flexBetween}>
					<Text {...style.textCss}>Shipping (+)</Text>
					<Text {...smallTextCss}>৳{data?.shippingCharge?.toFixed(2)?.toLocaleString()}</Text>
				</Flex>

				{data?.discount > 0 && (
					<Flex {...style.flexBetween}>
						<Text {...style.textCss}>Discount (-)</Text>
						<Text {...smallTextCss}>
							- ৳
							{parseFloat(data?.discount || 0)
								?.toFixed(2)
								?.toLocaleString()}
						</Text>
					</Flex>
				)}
				{data?.vat > 0 && (
					<Flex {...style.flexBetween}>
						<Text {...style.textCss}>VAT (+)</Text>
						<Text {...smallTextCss}>
							৳
							{parseFloat(data?.vat || 0)
								?.toFixed(2)
								?.toLocaleString()}
						</Text>
					</Flex>
				)}
				<Separator mt={2} />
				<Flex {...style.flexBetween}>
					<Text {...textCss}>Total</Text>
					<Text {...textCss}>৳{data?.total?.toFixed(2)?.toLocaleString()}</Text>
				</Flex>
			</VStack>
		</Box>
	);
};

const smallTextCss: any = {
	fontSize: 'sm',
	color: 'gray.600',
	fontWeight: '500',
};

const textCss: any = {
	fontSize: 'md',
	color: 'gray.900',
	fontWeight: '600',
};

export default SummaryItems;
