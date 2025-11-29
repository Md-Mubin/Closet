'use server';

import { unstable_cache } from 'next/cache';

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND;

async function fetchAllProduct(id?: string, limit?: string) {
	const token = process.env.NEXT_PUBLIC_TOKEN;
	let str = `limit=${limit || '99'}&sort=createdAt&status=published`;
	if (id) {
		str = `limit=${limit || '99'}&sort=createdAt&status=published&category_in=${id}`;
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
			cache: 'no-store',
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

export async function getAllProduct(id?: string, limit?: string) {
	const cacheKey = `products-${id || 'all'}-${limit || '99'}`;
	const getCachedProducts = unstable_cache(async () => fetchAllProduct(id, limit), [cacheKey], {
		revalidate: 900, // 15 minutes
		tags: [cacheKey, 'products'],
	});
	return getCachedProducts();
}
