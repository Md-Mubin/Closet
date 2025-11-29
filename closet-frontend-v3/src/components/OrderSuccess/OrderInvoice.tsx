'use client';

import { Box, Text, VStack, Spinner } from '@chakra-ui/react';
import { CheckCircle } from 'lucide-react';

import { orderSuccessStyles } from './orderSuccessStyles';
import Link from 'next/link';
import { ThemeButton } from '../custom-ui';
import OrderLoading from './OrderLoading';
import DeliveryInformation from './DeliveryInformation';
import OrderTimeline from './OrderTimeline';
import ContactInformation from './ContactInformation';
import SummaryItems from './SummaryItems';
import Overview from './Overview';
import { useGetQuery } from '@/store/services/commonApi';

export default function OrderInvoice({ contents, id }: { contents?: any; id: string }) {
	const { data, isFetching } = useGetQuery(
		{
			path: `user-api/orders/get-document/invoice/${id}`,
		},
		{ skip: !id }
	);

	if (isFetching) {
		return <OrderLoading />;
	}

	return (
		<Box {...orderSuccessStyles.pageContainer}>
			<Box {...orderSuccessStyles.mainContainer}>
				<VStack
					gap={6}
					w='full'>
					{/* ✅ Success Icon */}
					<CheckCircle {...orderSuccessStyles.successIcon} />

					{/* ✅ Main Message */}
					<Text {...orderSuccessStyles.mainHeading}>Order Summary!</Text>
					<Text {...orderSuccessStyles.subHeading}>Order Details for Invoice #{id}</Text>

					{/* ✅ Order Number (Clickable) */}
					<Overview data={data} />

					{/* ✅ Order Summary */}
					<SummaryItems data={data} />

					{/* ✅ Delivery Information */}
					<DeliveryInformation data={data} />

					{/* ✅ Order Timeline */}
					<OrderTimeline data={data} />

					{/* ✅ Contact Information */}
					<ContactInformation
						data={data}
						contents={contents}
					/>

					{/* ✅ Action Buttons */}
					<VStack
						gap={3}
						w='full'>
						<Link href='/'>
							<ThemeButton variant='outline'>Continue Shopping</ThemeButton>
						</Link>
					</VStack>
				</VStack>
			</Box>
		</Box>
	);
}
