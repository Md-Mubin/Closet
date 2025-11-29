import { Response } from 'express';
import mongoose from 'mongoose';

// Define the options type for the getDocumentByField function.
type EndwareType = {
	model: mongoose.Model<any>; // The Mongoose model to query.
	populate?: any; // Optional: instructions for populating referenced fields.
	select?: string; // Optional: fields to include in the result.
	exclude?: string; // Optional: fields to exclude from the result.
};

const getDocumentByField = ({ model, populate, select, exclude }: EndwareType) => {
	return async (req: any, res: Response): Promise<Response> => {
		try {
			// Extract the 'slug' from the request parameters.
			const { value, field } = req.params;

			// Validate that the slug is provided and not empty.
			if (!value || value.trim() === '') {
				return res.status(400).json({ message: 'Value parameter is required.' });
			}

			if (!field || field.trim() === '') {
				return res.status(400).json({ message: 'Field parameter is required.' });
			}

			// Check if the model schema has the specified field
			const schemaFields = Object.keys(model.schema.paths);
			if (!schemaFields.includes(field)) {
				return res.status(400).json({
					message: `This model does not support '${field}' field based query. Field not found in schema.`,
				});
			}

			// Retrieve any additional query filters set by earlier middleware (if available).
			const queryHelper = (req as any).queryHelper || {};

			// Ensure the query includes filtering by the provided field (convert to lowercase for consistency).
			queryHelper[field] = value.trim();

			// Build the Mongoose query to find one document matching the query helper criteria.
			let query = model.findOne({ [field]: value });

			// If a 'populate' option is provided, apply population to the query.
			if (populate) query = query.populate(populate);

			// If a 'select' option is provided, apply it to the query for field selection.
			if (select) query = query.select(select);

			// If an 'exclude' option is provided, apply it to the query for field exclusion.
			if (exclude) query = query.select(exclude);

			// Execute the query to retrieve the document from the database.
			const data = await query.exec();

			// If no document is found, return a 404 Not Found response.
			if (!data) {
				return res.status(404).json({ message: `Document with the provided ${field} not found.` });
			}

			// If a document is found, return it with a 200 OK response.
			return res.status(200).json(data);
		} catch (error: any) {
			// In case of any errors,
			// extract the error message and return a 500 Internal Server Error response.
			const message = error.message || 'An error occurred while retrieving the document.';

			return res.status(500).json({ message });
		}
	};
};

export default getDocumentByField;
