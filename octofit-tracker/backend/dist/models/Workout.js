import mongoose, { Schema } from 'mongoose';
const workoutSchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    type: { type: String, required: true },
    duration: { type: Number, required: true },
    exercises: [
        {
            name: String,
            sets: Number,
            reps: Number,
        },
    ],
    difficulty: {
        type: String,
        enum: ['beginner', 'intermediate', 'advanced'],
        default: 'beginner'
    },
}, { timestamps: true });
export const Workout = mongoose.model('Workout', workoutSchema);
