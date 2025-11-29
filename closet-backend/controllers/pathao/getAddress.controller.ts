import getPathaoData from '../../lib/functions/findAddress.js';
import { getPathaoToken } from './getPathaoToken.js';

const pathaoAddressController = async (req: any, res: any) => {
	try {
		// const token = req.headers.authorization?.split(' ')[1];
		const token = await getPathaoToken();
		if (!token) {
			return res
				.status(401)
				.json({ message: 'Authorization token is missing' });
		}

		const { recipient_address } = req.body;
		if (!recipient_address) {
			return res.status(400).json({ message: 'Address is required' });
		}

		// Step 1: Get City List
		const { cities } = await getPathaoData(token);

		// Find City
		const lowerCaseAddress = recipient_address.toLowerCase();
		const cityMatch = cities.find((city: any) =>
			lowerCaseAddress.includes(city.city_name.toLowerCase())
		);
		// console.log('matched city:', cityMatch);

		if (!cityMatch) {
			return res.status(404).json({ message: 'City not found in Pathao data' });
		}

		// Step 2: Get Zone List
		const { zones } = await getPathaoData(token, cityMatch.city_id);

		const zoneMatch = zones.find((zone: any) =>
			lowerCaseAddress.includes(zone.zone_name.toLowerCase())
		);
		// console.log('matched zone:', zoneMatch);
		// Step 3: Get Area List (if zone found)
		const { areas } = zoneMatch
			? await getPathaoData(token, cityMatch.city_id, zoneMatch.zone_id)
			: { areas: [] };

		const areaMatch = areas.find((area: any) =>
			lowerCaseAddress.includes(area.area_name.toLowerCase())
		);
		// console.log('matched area:', areaMatch);
		return res.status(200).json({
			message: 'Location extracted successfully',
			data: {
				city: cityMatch || null,
				zone: zoneMatch || null,
				area: areaMatch || null,
			},
		});
	} catch (e: any) {
		console.error(e);
		return res.status(500).json({ message: 'Internal Server Error' });
	}
};
export default pathaoAddressController;
