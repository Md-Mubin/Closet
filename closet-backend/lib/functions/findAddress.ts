import axios from 'axios';

// Utility to make API requests safely
const safeApiCall = async (url: string, token: string) => {
	try {
		const response = await axios.get(url, {
			headers: { Authorization: `Bearer ${token}` },
		});
		return response?.data?.data?.data || [];
	} catch (error) {
		console.error(`Error fetching data from ${url}:`, error);
		return [];
	}
};

const getPathaoData = async (
	token: string,
	cityId?: number,
	zoneId?: number
) => {
	try {
		// 1. Get Cities
		const cities = await safeApiCall(
			`${process.env.PATHAO_BASE_URL}/aladdin/api/v1/city-list`,
			token
		);

		if (!cityId) return { cities, zones: [], areas: [] };

		// 2. Get Zones (If City ID is provided) cities/{{city_id}}/zone-list
		const zones = await safeApiCall(
			`${process.env.PATHAO_BASE_URL}/aladdin/api/v1/cities/${cityId}/zone-list`,
			token
		);

		if (!zoneId) return { cities, zones, areas: [] };

		// 3. Get Areas (If Zone ID is provided)
		const areas = await safeApiCall(
			`${process.env.PATHAO_BASE_URL}/aladdin/api/v1/zones/${zoneId}/area-list`,
			token
		);

		return { cities, zones, areas };
	} catch (error) {
		throw new Error(`Error fetching Pathao data: ${error}`);
	}
};

export default getPathaoData;
