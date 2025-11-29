'use server';

import { unstable_cache } from 'next/cache';

type GetAllProps = {
	limit?: number;
	sort?: string;
	status?: string;
	path: string;
	page?: number;
	params?: any;
	categoryId?: any;
	subCategoryId?: any;
	slug?: string;
	query?: Record<string, any>; // ✅ Added this line
};

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND;

async function fetchAll({
	limit = 9999,
	sort = '-createdAt',
	status = 'published',
	path,
	page = 1,
	categoryId = '',
	subCategoryId = '',
	slug = '',
	query = {}, // ✅ Default empty object
}: GetAllProps) {
	const token = process.env.NEXT_PUBLIC_TOKEN;

	const headers: Record<string, string> = {
		'Content-Type': 'application/json',
	};

	if (token) {
		headers['authorization'] = `Bearer ${token}`;
	}

	// Build query parameters
	const queryParams = new URLSearchParams({
		limit: limit.toString(),
		sort,
		categoryId,
		subCategoryId,
		page: page.toString(),
		status, // ✅ use passed status value
	});

	if (slug) queryParams.append('slug', slug);

	// ✅ Append custom query filters dynamically
	Object.entries(query).forEach(([key, value]) => {
		if (value !== undefined && value !== null) {
			queryParams.append(key, String(value));
		}
	});

	const api = `${BASE_URL}/${path}?${queryParams.toString()}`;

	const res = await fetch(api, {
		method: 'GET',
		cache: 'no-store',
		headers,
	});

	if (!res.ok) {
		console.error(`Failed to fetch contents, Status: ${res.status}`);
		const errorText = await res.text();
		console.error('Error response:', errorText);
		return { doc: [] };
	}

	const data = await res.json();
	// console.log('server data categoryData:', data);
	return data;
}

async function getAll(props: GetAllProps) {
	const {
		path,
		limit = 9999,
		sort = '-createdAt',
		status = 'published',
		page = 1,
		categoryId = '',
		subCategoryId = '',
		slug = '',
		query = {},
	} = props;

	// Create a unique cache key based on all parameters
	const queryString = JSON.stringify(query);
	const cacheKey = `all-${path}-${limit}-${sort}-${status}-${page}-${categoryId}-${subCategoryId}-${slug}-${queryString}`;

	const getCached = unstable_cache(async () => fetchAll(props), [cacheKey], {
		revalidate: 900, // 15 minutes
		tags: [cacheKey, path, 'all'],
	});

	return getCached();
}

export default getAll;
