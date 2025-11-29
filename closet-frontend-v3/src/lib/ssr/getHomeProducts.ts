'use server';

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND;

export async function getHomeProducts(id?: string, limit?: string) {
	const token = process.env.NEXT_PUBLIC_TOKEN;
	let str = `limit=${limit || 8}&sort=-priority`;
	if (id) {
		str = `limit=8&sort=-priority&collection_in=${id}`;
	}

	const headers: Record<string, string> = {
		'Content-Type': 'application/json',
	};

	if (token) {
		headers['authorization'] = `${token}`;
	}

	if (!BASE_URL) {
		return { doc: [] } as any;
	}
	const api = `${BASE_URL}/user-api/products?${str}`;

	try {
		const res = await fetch(api, {
			next: { revalidate: 60 },
			headers,
		});

		if (!res.ok) {
			return { doc: [] } as any;
		}

		const data = await res.json();
		return data as any;
	} catch (_) {
		return { doc: [] } as any;
	}
}
