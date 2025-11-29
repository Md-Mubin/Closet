import { Request, Response } from 'express';
import mongoose from 'mongoose';

type CustomRequest = Request & {
	body: mongoose.Document;
};

const createOrUpdateDocument = (model: mongoose.Model<any>) => {
	return async (req: CustomRequest, res: Response): Promise<Response> => {
		const documentData = req.body;

		try {
			let document = await model.findOne();

			if (document) {
				// Update existing document
				document = await model.findOneAndUpdate({ $set: documentData }, { new: true });
			} else {
				// Create new document
				document = new model({ ...documentData });
				await document.save();
			}

			return res.status(200).json(document);
		} catch (e: any) {
			console.error(e);
			return res.status(500).json({ message: 'Internal Server Error' });
		}
	};
};

export default createOrUpdateDocument;
