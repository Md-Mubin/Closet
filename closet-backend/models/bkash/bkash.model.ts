
import mongoose, { Schema } from 'mongoose';
const payment = new Schema({
    userId: {
        type: Number,
    },
    amount: {
        type: Number,
    },
    trxID: {
        type: String,
    },
    paymentID: {
        type: String,
    },
    date: {
        type: String,
    }
}, { timestamps: true })

const BkashPayment = mongoose.model<any>('BkashPayment', payment);
export default BkashPayment;

// import mongoose from 'mongoose';

// const bkashSchema = new mongoose.Schema({
//     auth_token: {
//         type: String,
//         required: true,
//     }
// }, { timestamps: true });

// const Bkash = mongoose.models.Bkash || mongoose.model('Bkash', bkashSchema);
// export default Bkash;