import { required } from 'joi';
import mongoose, { Schema } from 'mongoose';
const schema = new Schema(
	{
		name: {
			type: String,
			required: true,
		},
		image: {
			type: String,
			required: true,
		},
		title: { type: String, required: true },
		subTitle: { type: String, required: true },
		description: { type: String, required: true },
		btnText: { type: String, required: true },
		href: { type: String, required: true },
		isActive: { type: Boolean, default: true, required: true },
		priority: {
			type: Number,
			default: 0,
			required: true,
		},
	},
	{ timestamps: true }
);

const Banner = mongoose.model<any>('Banner', schema);
export default Banner;
export { default as settings } from './banner.settings.js';

///////////////////////////////// version 1
// import mongoose, { Schema } from 'mongoose';
// const schema = new Schema(
// 	{
// 		name: {
// 			type: String,
// 		},
// 		image: {
// 			type: String,
// 		},
// 		priority: {
// 			type: Number,
// 			default: 0,
// 		},
// 	},
// 	{ timestamps: true }
// );

// const Banner = mongoose.model<any>('Banner', schema);
// export default Banner;
// export { default as settings } from './banner.settings.js';
