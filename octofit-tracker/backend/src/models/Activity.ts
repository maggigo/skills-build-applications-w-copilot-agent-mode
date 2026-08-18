import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IActivity extends Document {
  user: Types.ObjectId;
  type: 'running' | 'cycling' | 'swimming' | 'workout';
  duration: number; // in minutes
  distance?: number; // in km
  calories: number;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
}

const activitySchema = new Schema<IActivity>(
  {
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
  },
  { timestamps: true }
);

export const Activity = mongoose.model<IActivity>('Activity', activitySchema);
