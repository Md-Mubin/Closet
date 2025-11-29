import { ProfilePageComponent } from '@/components/Profile';
import PageLayout from '@/components/Layout/PageLayout';
import { getContents } from '@/hooks/getContents';

export default async function ProfilePage() {
	const contents = await getContents();
	return (
		<PageLayout contents={contents}>
			<ProfilePageComponent />
		</PageLayout>
	);
}
