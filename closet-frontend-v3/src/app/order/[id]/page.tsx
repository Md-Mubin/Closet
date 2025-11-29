import { SingleOrderPageComponent } from '@/components/Profile';
import PageLayout from '@/components/Layout/PageLayout';
import { getContents } from '@/hooks/getContents';

export default async function OrderPage({ params }: any) {
	const contents = await getContents();
	return (
		<PageLayout contents={contents}>
			<SingleOrderPageComponent
				orderId={params.id}
				contents={contents}
			/>
		</PageLayout>
	);
}
