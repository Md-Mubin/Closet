'use server';

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND;

export async function getAllCollection(id?: string, limit?: string) {
	const token = process.env.NEXT_PUBLIC_TOKEN;
	let str = `limit=${limit || '99'}&sort=createdAt&status=published`;
	if (id) {
		str = `limit=${
			limit || '99'
		}&sort=createdAt&status=published&collection_in=${id}`;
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

	const api = `${BASE_URL}/user-api/collections?${str}`;

	try {
		const res = await fetch(api, {
			next: { revalidate: 60 },
			headers,
		});

		if (!res.ok) {
			return { doc: [] } as any;
		}

		const data = await res.json();
		return data || { doc: [] };
	} catch (error) {
		console.error('getAllCollection error:', error);
		return { doc: [] } as any;
	}
}
