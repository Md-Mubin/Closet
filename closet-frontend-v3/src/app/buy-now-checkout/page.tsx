import BuyNowCheckoutPageComponent from '@/components/Checkout/BuyNowCheckoutPageComponent';
import React from 'react';
import { getContents } from '@/hooks/getContents';
import PageLayout from '@/components/Layout/PageLayout';

const page = async () => {
	const contents = await getContents();
	return (
		<PageLayout contents={contents}>
			<BuyNowCheckoutPageComponent />
		</PageLayout>
	);
};

export default page;
