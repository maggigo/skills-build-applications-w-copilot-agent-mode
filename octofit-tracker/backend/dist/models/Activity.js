import mongoose, { Schema } from 'mongoose';
const activitySchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    type: {
        type: String,
        enum: ['running', 'cycling', 'swimming', 'workout'],
        required: true
    },
    duration: { type: Number, required: true },
    distance: Number,
    calories: { type: Number, required: true },
    date: { type: Date, required: true },
}, { timestamps: true });
export const Activity = mongoose.model('Activity', activitySchema);
