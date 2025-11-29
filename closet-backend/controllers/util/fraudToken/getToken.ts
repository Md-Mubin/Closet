
import axios from 'axios';
import fs from 'fs/promises';
// import path from 'path';
// import { fileURLToPath } from 'url';
// import { dirname } from 'path';

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = dirname(__filename);

// const cachePath = path.join(__dirname, 'token-cache.json');
// let inMemoryToken: { token: string; expiry: number } | null = null;
// let tokenPromise: Promise<string> | null = null;

// Save token to file and memory
// const saveTokenToFile = async (token: string, expiry: number) => {
// 	inMemoryToken = { token, expiry };
// 	try {
// 		await fs.writeFile(cachePath, JSON.stringify({ token, expiry }));
// 	} catch (error) {
// 		console.warn(
// 			'Failed to write token to file, using memory cache only.store it in a vairable, then use fs.writeFile'
// 		);
// 	}
// };
// // Read token from memory or file if valid
// const readTokenFromFile = async () => {
// 	if (inMemoryToken && inMemoryToken.expiry > Date.now()) return inMemoryToken;
// 	try {
// 		const data = await fs.readFile(cachePath, 'utf-8');
// 		const parsed = JSON.parse(data);
// 		if (parsed.token && parsed.expiry > Date.now()) {
// 			inMemoryToken = parsed; // cache in memory
// 			return parsed;
// 		}
// 	} catch {
// 		return null;
// 	}
// };

export const getToken = async (): Promise<string> => {
	// const cached = await readTokenFromFile();
	// if (cached?.token && cached.expiry > Date.now()) {
	// 	return cached.token;
	// }

	// Get new token
	const response = await axios.post('https://api.uddoktabd.com/login.php', {
		username: process.env.FRAUD_CHECKER_USERNAME,
		password: process.env.FRAUD_CHECKER_PASSWORD,
	});

	const token = response.data?.token; // Adjust based on actual token field name
	if (!token) throw new Error('Failed to retrieve token');

	// const tokenExpiry = Date.now() + 15 * 60 * 60 * 1000; // 15 hours in ms
	// await saveTokenToFile(token, tokenExpiry);
	return token;
};




// import axios from 'axios';
// import fs from 'fs/promises';
// import path from 'path';
// import { fileURLToPath } from 'url';
// import { dirname } from 'path';

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = dirname(__filename);

// const fraudTokenCachePath = path.join(__dirname, 'token-cache.json');

// let fraudTokenMemory: { token: string; expiry: number } | null = null;
// let fraudTokenPromise: Promise<string> | null = null;

// // Save token to memory + file
// const saveFraudToken = async (token: string, expiry: number) => {
// 	fraudTokenMemory = { token, expiry };
// 	try {
// 		await fs.writeFile(fraudTokenCachePath, JSON.stringify({ token, expiry }));
// 	} catch {
// 		console.warn('⚠️ Could not write fraud token to file, memory cache used only');
// 	}
// };

// // Read token from memory/file
// const readFraudToken = async () => {
// 	if (fraudTokenMemory && fraudTokenMemory.expiry > Date.now()) return fraudTokenMemory;
// 	try {
// 		const data = await fs.readFile(fraudTokenCachePath, 'utf-8');
// 		const parsed = JSON.parse(data);
// 		if (parsed.token && parsed.expiry > Date.now()) {
// 			fraudTokenMemory = parsed;
// 			return parsed;
// 		}
// 	} catch {
// 		return null;
// 	}
// };

// // Environment getter
// const getEnv = (key: string): string => {
// 	const val = process.env[key];
// 	if (!val) throw new Error(`Missing environment variable: ${key}`);
// 	return val;
// };

// // Main token function
// export const getToken = async (): Promise<string> => {
// 	if (fraudTokenPromise) return fraudTokenPromise;

// 	fraudTokenPromise = (async () => {
// 		const cached = await readFraudToken();
// 		if (cached?.token && cached.expiry > Date.now()) {
// 			return cached.token;
// 		}

// 		try {
// 			console.log('🔄 Fetching new fraud-checker token...');

// 			const response = await axios.post('https://api.uddoktabd.com/login.php', {
// 				username: getEnv('FRAUD_CHECKER_USERNAME'),
// 				password: getEnv('FRAUD_CHECKER_PASSWORD'),
// 			});

// 			const token = response.data?.token;
// 			if (!token) throw new Error('❌ Failed to retrieve fraud-checker token');

// 			const expiry = Date.now() + 15 * 60 * 60 * 1000; // 15 hours
// 			await saveFraudToken(token, expiry);

// 			console.log('✅ Fraud-checker token fetched and cached.');
// 			return token;
// 		} catch (error: any) {
// 			console.error('❌ Error fetching fraud-checker token:', error?.response?.data || error.message);
// 			throw new Error('Error fetching fraud-checker token');
// 		}
// 	})();

// 	try {
// 		return await fraudTokenPromise;
// 	} finally {
// 		fraudTokenPromise = null;
// 	}
// };
