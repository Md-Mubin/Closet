// pathaoLoginController
import axios from 'axios';
import { getPathaoToken } from './getPathaoToken.js';

// Generate Access Token
// https://courier-api-sandbox.pathao.com/aladdin/api/v1/city-list
// https://courier-api-sandbox.pathao.com
export const getPathaoCities = async (token: string) => {
	try {
		const response = await axios.get(
			`${process.env.PATHAO_BASE_URL}/aladdin/api/v1/city-list`,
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

const pathaoCityController = async (req: any, res: any) => {
	try {
		//
		// console.log('auth token:', req.headers.authorization);
		// const token = req.headers.authorization?.split(' ')[1]; // Extract token from Bearer
		const token = await getPathaoToken();
		console.log('token pathao:::::::::::::::::::::', token);
		if (!token) {
			return res
				.status(401)
				.json({ message: 'Authorization token is missing' });
		}

		// Place order using Pathao API
		const citiesData = await getPathaoCities(token);
		// console.log('city data:', citiesData?.data?.data?.data);
		// see data,  and status
		if (citiesData?.status === 200) {
			return res.status(200).json({
				message: 'City fetched successful',
				data: citiesData?.data?.data?.data,
			});
		} else {
			return res.status(citiesData?.status || 500).json({
				message: 'Failed to cities with Pathao',
				error: citiesData?.data,
			});
		}
	} catch (e: any) {
		console.log(e);
		return res.status(500).json({ message: 'Internal Server Error' });
	}
};

export default pathaoCityController;
