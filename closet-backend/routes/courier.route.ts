import axios from 'axios';
import express from 'express';
import { getToken } from '../controllers/util/fraudToken/getToken.js';

const router = express.Router();

router.get('/:id', async (req, res) => {
	const { id } = req.params;

	if (!id) {
		return res.status(400).json({ message: 'Phone number is required' });
	}

	try {
		const token = await getToken();
		// console.log('data get wiht token:', 'Bearer ' + token);
		const courier = await axios.get(
			`${process.env.COURIER_BASE_URL}/api/courier?phone=${id}`,
			{
				headers: {
					Authorization: 'Bearer ' + token,
				},
			}
		);

		return res.json(courier.data);
	} catch (error: any) {
		return res.status(500).json({ message: error.message });
	}
});

export default router;
