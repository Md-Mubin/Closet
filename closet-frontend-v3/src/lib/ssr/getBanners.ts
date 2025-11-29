'use server';

import { unstable_cache } from 'next/cache';

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND;

export const getBanners = unstable_cache(
	async () => {
		const token = process.env.NEXT_PUBLIC_TOKEN;
		let str = `limit=5&sort=priority&isActive=true`;

		const headers: Record<string, string> = {
			'Content-Type': 'application/json',
		};

		if (token) {
			headers['authorization'] = `${token}`;
		}

		if (!BASE_URL) {
			return { doc: [] } as any;
		}

		const api = `${BASE_URL}/user-api/banners?${str}`;

		try {
			const res = await fetch(api, {
				headers,
			});

			if (!res.ok) {
				return { doc: [] } as any;
			}

			const data = await res.json();
			return data || { doc: [] };
		} catch (error) {
			console.error('get banners error:', error);
			return { doc: [] } as any;
		}
	},
	['banners'],
	{
		revalidate: 1800, // 30 minutes
		tags: ['banners'],
	}
);
