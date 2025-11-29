import React from 'react';
import PageLayout from '../Layout/PageLayout';
import { Box, Container, Grid, Heading } from '@chakra-ui/react';
import CheckoutSteps from '../Checkout/CheckoutSteps';
import BuyNowCartItems from '../Cart/BuyNowCartItems';
import BuyNowOrderSummary from '../Checkout/BuyNowOrderSummary';
import Coupon from '../reusable/Coupon';
import { getContents } from '@/hooks/getContents';

const BuyNowCartPageComponent = async () => {
	const [contents] = await Promise.all([getContents()]);

	return (
		<PageLayout contents={contents}>
			<Container
				maxW='7xl'
				py={8}>
				{/* Header */}
				<Box
					textAlign='center'
					mb={8}>
					<Heading
						size='xl'
						fontWeight='500'
						mb={2}>
						Buy Now Cart
					</Heading>
					<CheckoutSteps currentStep={0} />
				</Box>

				{/* Main Layout */}
				<Grid
					templateColumns={{ base: '1fr', lg: '1.2fr 0.8fr' }}
					gap={12}
					alignItems='start'>
					{/* Left Side - Cart Items + Coupon */}
					<Box>
						<BuyNowCartItems />
						{/* <Box mt={6}>
							<Coupon />
						</Box> */}
					</Box>

					{/* Right Side - Order Summary */}
					<BuyNowOrderSummary isCartPage={true} />
				</Grid>
			</Container>
		</PageLayout>
	);
};

export default BuyNowCartPageComponent;
