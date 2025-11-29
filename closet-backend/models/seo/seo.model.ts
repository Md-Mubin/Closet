import mongoose, { Schema } from 'mongoose';
const schema = new Schema(
	{
		page: { type: String, required: true },
		slug: { type: String, required: true, unique: true },
		title: { type: String, required: true },
		description: { type: String, required: true },
		image: {
			type: String,
		},
		keywords: [String],
		tags: [String],
	},
	{ timestamps: true }
);

const Seo = mongoose.model<any>('Seo', schema);
export default Seo;
export { default as settings } from './seo.settings.js';
