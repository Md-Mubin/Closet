import mongoose, { Schema, Types } from 'mongoose';
import { Order, SettingsType, filters } from '../../imports.js';
import Ledger from '../ledger/ledger.model.js';

const schema = new Schema<any>(
	{
		invoice: {
			type: String,
			trim: true,
		},
		paymentInvoice: {
			type: String,
			trim: true,
		},
		currency: String,
		attachments: [String],
		status: {
			type: String,
			enum: ['pending', 'received', 'completed', 'failed', 'refunded', 'void'],
			default: 'pending',
		},

		// checkNo: String,
		walletNo: String,
		amount: {
			type: Number,
			required: true,
		},
		order: {
			type: Schema.Types.ObjectId,
			ref: 'Order',
		},
		customer: {
			type: Schema.Types.ObjectId,
			ref: 'Customer',
		},
		supplier: {
			type: Schema.Types.ObjectId,
			ref: 'Supplier',
		},
		payment: {
			type: Schema.Types.ObjectId,
			ref: 'Payment',
		},
		trnxId: String,
		reference: String,
		paymentMethod: {
			type: String,
			enum: [
				'cash',
				'cheque',
				'card',
				'bank',
				'bkash',
				'nagad',
				'rocket',
				'ssl',
				'stripe',
				'other',
			],
			// required: true,
		},

		account: {
			type: String,
			enum: ['debit', 'credit'],
			required: true,
		},
		date: {
			type: Date,
			required: true,
			default: Date.now,
		},
		tags: [String],
		note: {
			type: String,
			trim: true,
		},
		addedBy: {
			type: Schema.Types.ObjectId,
			ref: 'User',
		},
	},

	{
		timestamps: true,
	}
);

let isNewOrder = false;

schema.pre<any>('save', function (next) {
	isNewOrder = this.isNew;
	next();
});

// Pre-save hook to auto-increment the invoice number
schema.post<any>('save', async function (next) {
	try {
		if (this.status == 'refunded') {
			const getOrder: any = await Order.findById(this.order);
			getOrder.dueAmount = getOrder.dueAmount + this.amount;
			await getOrder.save();
		}
		if (isNewOrder) {
			if (this.order) {
				const getOrder: any = await Order.findById(this.order);
				const ledger = new Ledger({
					amount: this.amount,
					account: this.account,
					order: this.order,
					type: 'customer',
					amountReceived: this.account === 'credit' ? this.amount : 0,
					amountSent: this.account === 'debit' ? this.amount : 0,
					note: `Payment for ${getOrder?.invoice} with ${this.paymentMethod}`,
					date: this.date,
					customer: getOrder?.customer,
				});
				await ledger.save();
			}
		}
	} catch (error: any) {
		console.log('Error creating ledger entry:', error);
	}
});

type PaymentType = {
	invoice: string;
	amount: number;
	order: Types.ObjectId;
	date: Date;
	tags: string[];
	note: string;
	account: 'debit' | 'credit';
	customer: Types.ObjectId;
	supplier: Types.ObjectId;
	trnxId: string;

	paymentInvoice?: string;
	payment?: Types.ObjectId;
	paymentMethod:
		| 'cash'
		| 'cheque'
		| 'card'
		| 'bank'
		| 'bkash'
		| 'nagad'
		| 'rocket'
		| 'other'
		| 'ssl'
		| 'stripe';
	reference: string;
	currency: string;
	status: 'pending' | 'completed' | 'failed' | 'refunded';
	attachments: string[];
	createdAt: Date;
	addedBy?: Types.ObjectId;
};

export const paymentSettings: SettingsType<any> = {
	invoice: {
		edit: true,
		sort: true,
		// search: true,
		title: 'Invoice',
		type: 'string',
		required: true,
		trim: true,
		filter: {
			name: 'invoice',
			field: 'invoice',
			type: 'text',
			label: 'Invoice',
			title: 'Sort by invoice',
		},
	},
	paymentInvoice: {
		edit: true,
		sort: true,
		// search: true,
		title: 'Payment Invoice',
		type: 'string',
		// required: true,
		trim: true,
		filter: {
			name: 'paymentInvoice',
			field: 'paymentInvoice',
			type: 'text',
			label: 'Payment Invoice',
			title: 'Sort by payment invoice',
		},
	},

	status: {
		edit: true,
		title: 'Status',
		type: 'string',
		sort: true,

		filter: {
			name: 'status',
			field: 'status_in',
			type: 'multi-select',
			label: 'Status',
			title: 'Sort by status',
			key: 'status',
			category: 'distinct',
		},
	},

	customer: {
		edit: true,
		title: 'Customer',
		type: 'string',
	},
	supplier: {
		edit: true,
		title: 'Supplier',
		type: 'string',
	},
	attachments: {
		edit: true,
		title: 'Attachments',
		type: 'array-string',
	},

	trnxId: {
		edit: true,
		title: 'Transaction Id',
		type: 'string',

		filter: {
			name: 'trnxId',
			field: 'trnxId',
			type: 'text',
			label: 'Tranx Id',
			title: 'Sort by transaction id',
		},
	},
	walletNo: {
		edit: true,
		title: 'Wallet No',
		type: 'string',
	},

	reference: {
		edit: true,
		title: 'Reference',
		type: 'string',
		trim: true,
		filter: {
			name: 'reference',
			field: 'reference',
			type: 'text',
			label: 'Ref',
			title: 'Sort by reference Id',
		},
	},

	amount: {
		edit: true,
		type: 'number',
		title: 'Amount',
		required: true,
		sort: true,
		filter: {
			name: 'amount',
			field: 'amount',
			type: 'range',
			label: 'Amount',
			title: 'Sort by amount',
		},
	},

	order: {
		edit: true,
		type: 'string',
		title: 'Order',
	},

	note: {
		edit: true,
		type: 'string',
		title: 'Note',
	},

	date: {
		sort: true,
		type: 'string',
		title: 'Date',
		required: true,
		filter: {
			name: 'date',
			field: 'date',
			type: 'date',
			label: 'Date',
			title: 'Sort by expense date',
		},
	},

	paymentMethod: {
		edit: true,
		type: 'string',
		title: 'Payment Method',
		required: true,
		filter: {
			name: 'paymentMethod',
			field: 'paymentMethod',
			type: 'multi-select',
			label: 'Payment Method',
			title: 'Sort by payment method',
			category: 'distinct',
		},
	},

	currency: {
		edit: true,
		type: 'string',
		title: 'Currency',
	},

	account: {
		edit: true,
		sort: true,
		title: 'Account',
		type: 'string',
		required: true,
		filter: {
			name: 'account',
			field: 'account',
			type: 'multi-select',
			label: 'Account',
			title: 'Sort by account',
			options: [
				{ label: 'Debit', value: 'debit' },
				{ label: 'Credit', value: 'credit' },
			],
		},
	},

	createdAt: {
		sort: true,
		type: 'string',
		title: 'Date',
	},

	tags: {
		edit: true,
		sort: true,
		title: 'Tags',
		type: 'array-string',
		filter: filters.tags,
	},
	// walletNo: {
	// 	edit: true,
	// 	title: 'Wallet No',
	// 	type: 'string',
	// },
};

const Payment = mongoose.model<PaymentType>('Payment', schema);

export default Payment;
