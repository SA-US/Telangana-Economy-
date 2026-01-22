import mongoose from 'mongoose';

const FeedbackSchema = new mongoose.Schema(
  {
    feedbackId: {
      type: String,
      required: true,
      unique: true,
      default: () => `feedback_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    },
    userId: {
      type: String,
      required: true,
    },
    userName: {
      type: String,
      required: true,
    },
    userEmail: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ['dashboard', 'data', 'feature', 'bug', 'other'],
      required: true,
    },
    subject: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
    },
    status: {
      type: String,
      enum: ['pending', 'reviewed', 'resolved'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

FeedbackSchema.index({ userId: 1 });
FeedbackSchema.index({ status: 1 });

export default mongoose.models.Feedback || mongoose.model('Feedback', FeedbackSchema);