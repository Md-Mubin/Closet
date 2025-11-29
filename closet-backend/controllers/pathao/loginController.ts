// pathaoLoginController
import axios from 'axios';
import PathaoLogin from '../../models/pathao/login/pathaoLogin.js';

// Generate Access Token
export const postPahtaoLogin = async (data: any) => {
	try {
		const response = await axios.post(
			`${process.env.PATHAO_BASE_URL}/aladdin/api/v1/issue-token`,
			{
				client_id: process.env.PATHAO_CLIENT_ID,
				client_secret: process.env.PATHAO_CLIENT_SECRET,
				grant_type: process.env.PATHAO_GRAND_TYPE,
				password: data?.password,
				username: data?.username,
			}

			// PATHAO_USERNAME
			// PATHAO_USER_PASSWORD
		);

		return response;
	} catch (error) {
		throw new Error(`Error fetching access token: ${error}`);
	}
};

const pathaoLoginController = async (req: any, res: any) => {
	try {
		const { password, username } = req.body;
		const pathaoLoginRes = await postPahtaoLogin(req.body);
		//
		const existingUser = await PathaoLogin.findOne({
			username,
		});
		//
		// console.log('if exists:', existingUser);
		if (!existingUser) {
			const pathaoLogin = new PathaoLogin({
				password,
				username,
			});

			await pathaoLogin.save();
			return res.status(201).json({
				data: pathaoLoginRes?.data,
			});
		} else {
			return res.status(201).json({
				data: pathaoLoginRes?.data,
			});
		}

		// return res.status(201).json(saved);
	} catch (e: any) {
		console.log(e);
		return res.status(500).json({ message: 'Internal Server Error' });
	}
};

export default pathaoLoginController;
