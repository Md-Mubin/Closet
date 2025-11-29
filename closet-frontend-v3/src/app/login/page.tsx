import { LoginPageComponent } from '@/components/Auth';
import { getContents } from '@/hooks/getContents';
import PageLayout from '@/components/Layout/PageLayout';

export default async function Login() {
	const [contents] = await Promise.all([getContents()]);

	return (
		<PageLayout contents={contents}>
			<LoginPageComponent />
		</PageLayout>
	);
}
