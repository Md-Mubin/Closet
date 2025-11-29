import axios from 'axios';
import { getValue, setValue, unsetValue } from 'node-global-storage';
import { Request, Response, NextFunction } from 'express';

export const bkash_auth = async (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	try {
		unsetValue('id_token'); // Clear any existing token

		const { data } = await axios.post(
			process.env.BKASH_SANDBOX_GRANT_TOKEN || '',
			{
				app_key: process.env.BKASH_CHECKOUT_URL_APP_KEY,
				app_secret: process.env.BKASH_CHECKOUT_URL_APP_SECRET,
			},
			{
				headers: {
					'Content-Type': 'application/json',
					Accept: 'application/json',
					username: process.env.BKASH_CHECKOUT_URL_USER_NAME || '',
					password: process.env.BKASH_CHECKOUT_URL_PASSWORD || '',
				},
			}
		);
		// console.log('token', data.id_token);
		setValue('id_token', data.id_token, { protected: true });

		next();
	} catch (error: any) {
		return res.status(401).json({ error: error.message });
	}
};
