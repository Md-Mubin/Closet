import CheckoutPageComponent from '@/components/Checkout/CheckoutPageComponent';
import { getContents } from '@/hooks/getContents';
import PageLayout from '@/components/Layout/PageLayout';

export default async function Checkout() {
	const contents = await getContents();
	return (
		<PageLayout contents={contents}>
			<CheckoutPageComponent />
		</PageLayout>
	);
}
