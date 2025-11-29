import { Types } from 'mongoose';

type SMSType = {
	message: string;
	count: number;
	sentBy?: Types.ObjectId;
	recipient: string;
	status: 'pending' | 'sent' | 'failed';
	createdAt?: Date;
	source: 'store' | 'inventory' | 'order' | 'customer' | 'otp';
	isDeleted?: boolean;
	rate: number;
};

export default SMSType;
