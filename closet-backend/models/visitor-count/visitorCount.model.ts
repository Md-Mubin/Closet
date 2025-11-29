import mongoose, { Schema } from 'mongoose';

const schema = new Schema<any>({
	count: {
		type: Number,
		default: 0,
	},
	lastUpdated: {
		type: Date,
		default: Date.now,
	},
});

const VisitorCount = mongoose.model<any>('VisitorCount', schema);
export default VisitorCount;
export { default as settings } from './visitorCount.settings.js';
