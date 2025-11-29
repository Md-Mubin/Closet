import mongoose from 'mongoose';

const schema = new mongoose.Schema(
	{
		name: { type: String, trim: true, required: [true, 'Size is required'] },
		isActive: { type: Boolean, default: true },
		showInFilters: { type: Boolean, default: true },
	},
	{
		timestamps: true,
	}
);

const Size = mongoose.model('Size', schema);
export default Size;
export { default as settings } from './settings.js';
