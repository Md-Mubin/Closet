// pathaoLoginController
import axios from 'axios';
import { getPathaoToken } from './getPathaoToken.js';

// Generate Access Token
// https://courier-api-sandbox.pathao.com/aladdin/api/v1/city-list
// https://courier-api-sandbox.pathao.com
export const getPathaoAreas = async (zoneId: string, token: string) => {
	try {
		const response = await axios.get(
			`${process.env.PATHAO_BASE_URL}/aladdin/api/v1/zones/${zoneId}/area-list`,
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

const pathaoAreaController = async (req: any, res: any) => {
	try {
		//
		// const token = req?.headers?.authorization?.split(' ')[1];
		const token = await getPathaoToken();
		if (!token) {
			return res
				.status(401)
				.json({ message: 'Authorization token is missing' });
		}
		const zoneId = req?.query?.zoneId;
		const zoneData = await getPathaoAreas(zoneId, token);
		if (zoneData?.status === 200) {
			return res.status(200).json({
				message: 'zone fetched successful',
				data: zoneData?.data?.data?.data,
			});
		} else {
			return res.status(zoneData?.status || 500).json({
				message: 'Failed to get zoneId with Pathao',
				error: zoneData?.data,
			});
		}
	} catch (e: any) {
		console.log(e);
		return res.status(500).json({ message: 'Internal Server Error' });
	}
};

export default pathaoAreaController;
