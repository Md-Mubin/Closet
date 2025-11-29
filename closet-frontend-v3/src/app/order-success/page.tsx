import PageLayout from '@/components/Layout/PageLayout';
import { OrderSuccessPageComponent } from '@/components/OrderSuccess';
import { getContents } from '@/hooks/getContents';

export default async function OrderSuccessPage() {
	const contents = await getContents();
	return (
		<PageLayout contents={contents}>
			<OrderSuccessPageComponent />
		</PageLayout>
	);
}
