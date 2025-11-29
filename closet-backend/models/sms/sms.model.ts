import mongoose, { Schema } from 'mongoose';
import { SMSType } from './index.js';

const schema = new Schema<SMSType>(
	{
		message: {
			type: String,
			required: true,
		},
		count: {
			type: Number,
			required: true,
			default: 1,
		},
		sentBy: {
			type: Schema.Types.ObjectId,
			ref: 'User',
		},
		recipient: {
			type: String,
			required: true,
			trim: true,
		},
		status: {
			type: String,
			enum: ['pending', 'sent', 'failed', 'delivered'],
		},

		isDeleted: {
			type: Boolean,
			default: false,
			required: true,
		},
		rate: {
			type: Number,
			required: true,
			default: 0.4,
		},
	},

	{
		timestamps: true,
		toJSON: { virtuals: true },
	}
);

const SMS = mongoose.model<SMSType>('Sms', schema);
export default SMS;
