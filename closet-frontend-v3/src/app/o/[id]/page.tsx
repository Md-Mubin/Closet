import PageLayout from '@/components/Layout/PageLayout';
import OrderInvoice from '@/components/OrderSuccess/OrderInvoice';
import { getContents } from '@/hooks/getContents';

export default async function OrderSuccessPage({ params }: any) {
	const { id } = params;
	const contents = await getContents();

	return (
		<PageLayout contents={contents}>
			<OrderInvoice
				contents={[]}
				id={id}
			/>
		</PageLayout>
	);
}
