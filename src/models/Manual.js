const mongoose = require('mongoose');

const manualSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Manual title is required'],
      trim: true
    },
    bikeModel: {
      type: String,
      required: [true, 'Compatible bike model is required'],
      trim: true
    },
    motorBrand: {
      type: String,
      required: [true, 'Motor brand is required'],
      trim: true
    },
    category: {
      type: String,
      required: true,
      enum: [
        'Battery & Power Systems',
        'Motor & Controller',
        'Brakes & Drivetrain',
        'Display & Firmware',
        'Wiring & Schematics',
        'General Maintenance'
      ]
    },
    fileUrl: {
      type: String,
      required: [true, 'Manual file or document URL is required']
    },
    contentSummary: {
      type: String,
      trim: true
    },
    vectorEmbeddingId: {
      type: String,
      default: null
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  {
    timestamps: true
  }
);

// Compound index for target model filtering
manualSchema.index({ bikeModel: 1, motorBrand: 1 });
manualSchema.index({ category: 1 });

// Full text search index for title and contentSummary
manualSchema.index({ title: 'text', contentSummary: 'text' });

module.exports = mongoose.model('Manual', manualSchema);
