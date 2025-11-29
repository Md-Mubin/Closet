import mongoose from 'mongoose';

const schema = new mongoose.Schema(
	{
		name: { type: String, trim: true, required: [true, 'Color Name is required'] },
		isActive: { type: Boolean, default: true },
		colorCode: { type: String, trim: true },
		showInFilters: { type: Boolean, default: true },
	},
	{
		timestamps: true,
	}
);

const Color = mongoose.model('Color', schema);
export default Color;
export { default as settings } from './settings.js';
