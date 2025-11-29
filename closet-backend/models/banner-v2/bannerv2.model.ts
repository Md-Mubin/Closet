import mongoose, { Schema } from 'mongoose';
const schema = new Schema(
	{
		name: {
			type: String,
		},
		image: {
			type: String,
		},
		priority: {
			type: Number,
			default: 0,
		},
		link: { type: String, required: true },
		category: { type: String, enum: ['hero', 'body'], required: true },
		section: { type: String },
		show: { type: String, default: true },
	},
	{ timestamps: true }
);

const BannerV2 = mongoose.model<any>('BannerV2', schema);
export default BannerV2;
export { default as settings } from './bannerv2.settings.js';
