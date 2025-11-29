import mongoose from 'mongoose';

const schema = new mongoose.Schema(
	{
		name: { type: String, trim: true, required: [true, 'Name is required'] },
		section: { type: String, trim: true },
		image: {
			type: String,
			trim: true,
		},

		isVisible: {
			type: Boolean,
			default: true,
		},

		slug: { type: String, trim: true, lowercase: true },
		gallery: [{ type: String, trim: true }],
		description: { type: String, trim: true },
		refImage: { type: String, trim: true },
		content: { type: String },
		subContent: { type: String },
		url: { type: String, trim: true, lowercase: true },
		btnText: { type: String, trim: true },
		richContent: { type: String },
		list: [String],
		card: [
			{
				image: { type: String, trim: true },
				title: { type: String, trim: true },
				description: { type: String, trim: true },
			},
		],

		category: {
			type: String,
			enum: [
				'content',
				'rich-content',
				'list',
				'image',
				'gallery',
				'list-of-links',
				'video',
				'section',
				'card',
				'other',
			],
		},

		status: {
			type: String,
			enum: ['published', 'draft', 'archived'],
			required: true,
		},
		pageName: {
			type: String,
			enum: ['default', 'home', 'other'],
		},
		// links: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Link' }],

		isActive: { type: Boolean, default: true },
		priority: { type: Number, default: 0 },
		note: {
			type: String,
		},
	},
	{
		timestamps: true,
	}
);

const Content = mongoose.model('Content', schema);
export default Content;
export { default as settings } from './settings.js';
