import mongoose, { Schema } from 'mongoose';
import ReviewType from './review.types.js';
import Product from '../products/products.model.js';

const schema: Schema = new Schema<any>(
	{
		title: {
			type: String,
			required: true,
		},
		images: [String],
		description: {
			type: String,
		},
		rating: {
			type: Number,
			required: true,
			min: 1,
			max: 5,
		},
		status: {
			default: 'hidden',
			type: String,
			required: true,
			enum: ['published', 'hidden', 'flagged', 'irrelevant'],
		},
		customer: {
			type: Schema.Types.ObjectId,
			ref: 'Customer',
		},
		name: {
			type: String,
			required: true,
		},
		phone: {
			type: String,
		},
		product: {
			type: Schema.Types.ObjectId,
			ref: 'Product',
			required: true,
		},
	},
	{ timestamps: true }
);

let isNewItem = false;

schema.pre<any>('save', function (next) {
	isNewItem = this.isNew;
	next();
});

// Pre-save hook to auto-generate barcode
schema.pre<any>('save', async function (next) {
	try {
		if (this.isNew) {
			const product = await Product.findById(this.product);

			product.ratingCount = (product.ratingCount || 0) + 1;
			product.ratingSum = (product.ratingSum || 0) + this.rating;
			product.rating = product.ratingSum / product.ratingCount;

			await product.save();
		}

		next();
	} catch (error: any) {
		console.log(error);
		next();
	}
});

const Review = mongoose.model<ReviewType>('Review', schema);
export { default as settings } from './review.settings.js';
export default Review;
