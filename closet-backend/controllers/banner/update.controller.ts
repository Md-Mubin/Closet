import { Response } from 'express';
import { Banner } from '../../models/index.js';

const updateContent = async (req: any, res: any): Promise<Response> => {
	const content = req.body;
	try {
		const { slug } = req.query;

		if (!slug) {
			return res.status(400).json({ message: 'slug not found' });
		}

		const data = await Banner.findOne({});
		if (!data) {
			return res.status(404).json({ message: 'Content not found' });
		}

		// Assuming data and content are already defined

		Object.keys(content).forEach(key => {
			if (key in data[slug]) {
				if (typeof content[key] === 'object' && content[key] !== null) {
					Object.keys(content[key]).forEach(subKey => {
						data[slug][key][subKey] = content[key][subKey];
					});
				} else {
					data[slug][key] = content[key];
				}
			}
		});
		const saved = await data.save();
		return res.status(200).json(saved);
	} catch (e: any) {
		console.log(e.message);
		const message =
			process.env.NODE_ENV === 'production'
				? 'Internal Server Error'
				: e.message;
		return res.status(500).json({ message: e.message });
	}
};

export default updateContent;
