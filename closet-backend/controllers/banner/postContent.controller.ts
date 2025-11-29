import { Response } from 'express';
import { Banner } from '../../models/index.js';

const postContent = async (req: any, res: any): Promise<Response> => {
	try {
		const data = await Banner.findOne({});
		if (data) {
			return res.status(400).json({ message: 'Content already exists' });
		}
		const newContent = new Banner(req.body);
		const saved = await newContent.save();
		return res.status(200).json(saved);
	} catch (e: any) {
		console.log(e.message);
		const message =
			process.env.NODE_ENV === 'production'
				? 'Internal Server Error'
				: e.message;
		return res.status(500).json({ message: 'Internal Server Error' });
	}
};

export default postContent;