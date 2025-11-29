import mongoose, { Schema } from 'mongoose';

const schema = new Schema<any>(
	{
		// client_id: {
		// 	type: String,
		// 	required: [true, 'Client id is required'],
		// },
		// client_secret: {
		// 	type: String,
		// 	required: [true, 'Client secret is required'],
		// },
		// grant_type: {
		// 	type: String,
		// 	required: [true, 'Grant password is required'],
		// },
		username: {
			type: String,
			required: [true, 'User email is required'],
		},
		password: {
			type: String,
			required: [true, 'Password is required'],
		},
		
	},
	{
		timestamps: true,
	}
);

const PathaoLogin = mongoose.model<any>('PathaoLogin', schema);
export default PathaoLogin;
