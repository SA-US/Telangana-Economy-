import mongoose from 'mongoose';

const TeamMemberSchema = new mongoose.Schema(
  {
    memberId: {
      type: String,
      required: true,
      unique: true,
      default: () => `member_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    },
    name: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      required: true,
    },
    bio: {
      type: String,
    },
    skills: {
      type: [String],
      default: [],
    },
    avatar: {
      type: String,
    },
    linkedin: {
      type: String,
    },
    github: {
      type: String,
    },
    email: {
      type: String,
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

TeamMemberSchema.index({ order: 1 });

export default mongoose.models.TeamMember || mongoose.model('TeamMember', TeamMemberSchema);