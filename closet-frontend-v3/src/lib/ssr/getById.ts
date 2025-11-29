'server-only';

import { unstable_cache } from 'next/cache';

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND;

async function fetchById({ path, id }: any) {
	const api: string = `${BASE_URL}/${path}/${id}`;
	const res = await fetch(api, { cache: 'no-store' });
	if (!res.ok) {
		console.error('Failed to fetch data');
	}

	return res.json();
}

export async function getById({ path, id }: any) {
	const getCachedDoc = unstable_cache(async () => fetchById({ path, id }), [`doc-${path}-${id}`], {
		revalidate: 600, // 10 minutes
		tags: [`doc-${path}-${id}`],
	});
	return getCachedDoc();
}
