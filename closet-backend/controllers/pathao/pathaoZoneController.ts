// pathaoLoginController
import axios from 'axios';
import { getPathaoToken } from './getPathaoToken.js';

// Generate Access Token
// https://courier-api-sandbox.pathao.com/aladdin/api/v1/city-list
// https://courier-api-sandbox.pathao.com
export const getPathaoZones = async (cityId: string, token: string) => {
	try {
		const response = await axios.get(
			`${process.env.PATHAO_BASE_URL}/aladdin/api/v1/cities/${cityId}/zone-list`,
			{
				headers: {
					Authorization: `Bearer ${token}`,
				},
			}
		);
		return response;
	} catch (error) {
		throw new Error(`Error fetching cities: ${error}`);
	}
};

const pathaoZoneController = async (req: any, res: any) => {
	try {
		//
		// const token = req?.headers?.authorization?.split(' ')[1]; // Extract token from Bearer
		const token = await getPathaoToken();
		if (!token) {
			return res
				.status(401)
				.json({ message: 'Authorization token is missing' });
		}
		const cityId = req?.query?.cityId;
		// console.log('city id:', cityId);
		// Place order using Pathao API
		const zoneData = await getPathaoZones(cityId, token);
		// console.log('city data:', citiesData); citiesData?.data?.data?.data
		// see data,  and status
		if (zoneData?.status === 200) {
			return res.status(200).json({
				message: 'City fetched successful',
				data: zoneData?.data?.data?.data,
			});
		} else {
			return res.status(zoneData?.status || 500).json({
				message: 'Failed to cities with Pathao',
				error: zoneData?.data,
			});
		}
	} catch (e: any) {
		console.log(e);
		return res.status(500).json({ message: 'Internal Server Error' });
	}
};

export default pathaoZoneController;
