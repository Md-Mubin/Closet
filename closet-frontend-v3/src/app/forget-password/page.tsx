
import { getContents } from '@/hooks/getContents';
import PageLayout from '@/components/Layout/PageLayout';
import ForgotPasswordPageComponent from '@/components/ForgetPasswordPage/ForgetPasswordPageComponent';

export default async function Checkout() {
    const contents = await getContents();
    return (
        <PageLayout contents={contents}>
            <ForgotPasswordPageComponent />
        </PageLayout>
    );
}
