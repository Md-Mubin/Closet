import { SignupPageComponent } from '@/components/Auth';
import PageLayout from '@/components/Layout/PageLayout';
import { getContents } from '@/hooks/getContents';

export default async function Signup() {
	const contents = await getContents();
	return (
		<PageLayout contents={contents}>
			<SignupPageComponent />
		</PageLayout>
	);
}
