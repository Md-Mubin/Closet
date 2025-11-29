import { MyOrdersPageComponent } from '@/components/Profile';
import PageLayout from '@/components/Layout/PageLayout';
import { getContents } from '@/hooks/getContents';

export default async function MyOrdersPage() {
	const contents = await getContents();
	return (
		<PageLayout contents={contents}>
			<MyOrdersPageComponent />
		</PageLayout>
	);
}
