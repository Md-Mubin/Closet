'server-only';
const BASE_URL = process.env.NEXT_PUBLIC_BACKEND;

export async function getSingleCategory(id: string) {
	const token = process.env.NEXT_PUBLIC_TOKEN;
	const headers: Record<string, string> = {
		'Content-Type': 'application/json',
	};

	if (token) {
		headers['authorization'] = `${token}`;
	}

	const api: string = `${BASE_URL}/api/categories/${id}`;

	try {
		const res = await fetch(api, {
			cache: 'no-store',
			headers,
		});

		if (!res.ok) {
			console.error('Failed to fetch categories:', res.status, res.statusText);
			return {} as any;
		}

		const data = await res.json();
		return data as any;
	} catch (err: any) {
		return {} as any;
	}
}
