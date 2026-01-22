import mongoose from 'mongoose';

const DatasetSchema = new mongoose.Schema(
  {
    datasetId: {
      type: String,
      required: true,
      unique: true,
      default: () => `dataset_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    },
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ['stamp_registration', 'vehicle', 'investment', 'employment', 'infrastructure', 'other'],
      required: true,
    },
    fileUrl: {
      type: String,
      required: true,
    },
    fileSize: {
      type: String,
    },
    format: {
      type: String,
      enum: ['csv', 'json', 'sql'],
      default: 'csv',
    },
    version: {
      type: String,
      default: '1.0',
    },
    downloadCount: {
      type: Number,
      default: 0,
    },
    schema: {
      type: String,
    },
    isPublic: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

DatasetSchema.index({ category: 1 });
DatasetSchema.index({ isPublic: 1 });

export default mongoose.models.Dataset || mongoose.model('Dataset', DatasetSchema);