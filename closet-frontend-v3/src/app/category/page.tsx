import CategoriesPageComponent from '../../components/Category/CategoriesPageComponent';
import { getContents } from '@/hooks/getContents';

export default async function CategoriesPage() {
	const [contents] = await Promise.all([getContents()]);

	return <CategoriesPageComponent contents={contents} />;
}
