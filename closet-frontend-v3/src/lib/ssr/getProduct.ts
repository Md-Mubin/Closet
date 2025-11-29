'server-only';
const BASE_URL = process.env.NEXT_PUBLIC_BACKEND;

export async function getAProduct(productId: string) {
	const api: string = `${BASE_URL}/products/${productId}`;
	const res = await fetch(api, { next: { revalidate: 60 } });
	if (!res.ok) {
		console.error('Failed to fetch data');
	}

	return res.json();
}