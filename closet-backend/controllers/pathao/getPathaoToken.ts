import axios from 'axios';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const cachePath = path.join(__dirname, 'token-cache-pathao.json');

let inMemoryToken: { token: string; expiry: number } | null = null;
let tokenPromise: Promise<string> | null = null;

// Save token to file and memory
const saveTokenToFile = async (token: string, expiry: number) => {
	inMemoryToken = { token, expiry };
	try {
		await fs.writeFile(cachePath, JSON.stringify({ token, expiry }));
	} catch (error) {
		console.warn(
			'⚠️ Failed to write token to file. Falling back to memory cache only.'
		);
	}
};

// Read token from memory or file if valid
const readTokenFromFile = async () => {
	if (inMemoryToken && inMemoryToken.expiry > Date.now()) return inMemoryToken;
	try {
		const data = await fs.readFile(cachePath, 'utf-8');
		const parsed = JSON.parse(data);
		if (parsed.token && parsed.expiry > Date.now()) {
			inMemoryToken = parsed;
			return parsed;
		}
	} catch {
		return null;
	}
};

// Validate required environment variables
const getEnv = (key: string): string => {
	const value = process.env[key];
	if (!value) throw new Error(`Missing environment variable: ${key}`);
	return value;
};

// Main token fetch function:
// fixed conflict
export const getPathaoToken = async (): Promise<string> => {
	if (tokenPromise) return tokenPromise;
	tokenPromise = (async () => {
		const cached = await readTokenFromFile();
		if (cached?.token && cached.expiry > Date.now()) {
			return cached.token;
		}
		try {
			console.log('🔄 Requesting new Pathao token...');

			const response = await axios.post(
				`${getEnv('PATHAO_BASE_URL')}/aladdin/api/v1/issue-token`,
				{
					client_id: getEnv('PATHAO_CLIENT_ID'),
					client_secret: getEnv('PATHAO_CLIENT_SECRET'),
					grant_type: getEnv('PATHAO_GRAND_TYPE'),
					username: getEnv('PATHAO_USERNAME'),
					password: getEnv('PATHAO_USER_PASSWORD'),
				}
			);

			const token = response?.data?.access_token;
			const tokenExpire = response?.data?.expires_in;

			if (!token || !tokenExpire) {
				throw new Error('Failed to retrieve token from response');
			}

			const expiry = Date.now() + tokenExpire * 1000;
			await saveTokenToFile(token, expiry);

			console.log('✅ New token fetched and cached.');
			return token;
		} catch (error: any) {
			console.error(
				'❌ Error fetching Pathao token:',
				error?.response?.data || error.message
			);
			throw new Error('Error fetching Pathao access token');
		}
	})();

	try {
		const token = await tokenPromise;
		return token;
	} finally {
		tokenPromise = null;
	}
};
