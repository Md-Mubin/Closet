import mongoose, { Schema, Document } from 'mongoose';

const PathaoWebhookEventSchema = new Schema({
	payload: { type: Schema.Types.Mixed }, // Stores full webhook body
	received_at: { type: Date, default: Date.now }, // Timestamp of receipt
});

export default mongoose.model<any>(
	'PathaoWebhookEvent',
	PathaoWebhookEventSchema
);
