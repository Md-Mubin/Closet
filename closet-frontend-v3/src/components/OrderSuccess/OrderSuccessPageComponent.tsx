'use client';

import { Box, Text, VStack, Spinner } from '@chakra-ui/react';
import { CheckCircle } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useGetSingleOrderQuery } from '@/store/services/authApi';
import { orderSuccessStyles } from './orderSuccessStyles';
import { Suspense } from 'react';
import Link from 'next/link';
import { ThemeButton } from '../custom-ui';
import OrderLoading from './OrderLoading';
import DeliveryInformation from './DeliveryInformation';
import OrderTimeline from './OrderTimeline';
import ContactInformation from './ContactInformation';
import SummaryItems from './SummaryItems';
import Overview from './Overview';

function OrderSuccessContent({ contents }: { contents?: any }) {
	const searchParams = useSearchParams();
	const orderId = searchParams.get('orderId');
	const { data, isLoading } = useGetSingleOrderQuery(orderId || '');

	if (isLoading) {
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
					<Text {...orderSuccessStyles.mainHeading}>Order Confirmed!</Text>
					<Text {...orderSuccessStyles.subHeading}>Thank you for your purchase</Text>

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

export default function OrderSuccessPageComponent() {
	return (
		<Suspense
			fallback={
				<Box p={8}>
					<VStack
						gap={6}
						w='full'
						py={20}>
						<Spinner
							size='xl'
							color='blue.500'
						/>
						<Text color='gray.600'>Loading order details...</Text>
					</VStack>
				</Box>
			}>
			<OrderSuccessContent />
		</Suspense>
	);
}
