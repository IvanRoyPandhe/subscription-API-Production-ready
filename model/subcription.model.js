import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Subscription name is required"],
        trim: true,
        minlength: 2,
        maxlength: 100,
    },
    price: {
        type: Number,
        required: [true, "Subscription price is required"],
        min: [0, 'Price must be greater than 0'],
        max: [1000, 'Price must be less than 1000'],
    },
    currency: {
        type: String,
        enum: ['USD', 'EUR', 'GBP'],
        default: 'USD',
    },
    frequency: {
        type: String,
        enum: ['daily', 'weekly', 'monthly', 'yearly'],
        required: true
    },
    category: {
        type: String,
        enum: ['sports', 'news', 'entertainment', 'lifestyle', 'technology', 'finance', 'politics', 'other'],
        required: true,
    },
    paymentMethod: {
        type: String,
        required: true,
        trim: true,
    },
    status: {
        type: String,
        enum: ['active', 'cancelled', 'expired'],
        default: 'active',
    },
    startDate: {
        type: Date,
        required: true,
        validate: {
            validator: (value) => value <= new Date(),
            message: 'Start date must be in the past'
        }
    },
    renewalDate: {
        type: Date,
        validate: {
            validator: function (value) {
                return value >= this.startDate;
            },
            message: 'Renewal date must be after the start date',
        }
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true,
    }
}, { timestamps: true });


// Auto calculate renewal date if missing.
// Auto calculate renewal date if missing.
subscriptionSchema.pre('save', function (next) {
    // Jika renewalDate sudah ada → lanjut
    if (this.renewalDate) return next();

    const startDate = new Date(this.startDate);

    switch (this.frequency) {
        case 'daily':
            startDate.setDate(startDate.getDate() + 1);
            break;
        case 'weekly':
            startDate.setDate(startDate.getDate() + 7);
            break;
        case 'monthly':
            startDate.setMonth(startDate.getMonth() + 1);
            break;
        case 'yearly':
            startDate.setFullYear(startDate.getFullYear() + 1);
            break;
        default:
            return next(new Error("Invalid frequency value"));
    }

    this.renewalDate = startDate;

    //auto-update status if renewal date has passed
    if (this.renewalDate < new Date()){
        this.status = 'expired'
    }

    next();
});


const Subscription = mongoose.model('Subscription', subscriptionSchema)
export default Subscription
