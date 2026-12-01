const mongoose = require('mongoose');

const serviceLogSchema = new mongoose.Schema(
  {
    bike: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Bike',
      required: [true, 'Associated bike is required']
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User is required']
    },
    serviceDate: {
      type: Date,
      default: Date.now
    },
    serviceType: {
      type: String,
      required: [true, 'Service type is required'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Service description is required'],
      trim: true
    },
    replacedParts: [
      {
        type: String,
        trim: true
      }
    ],
    cost: {
      type: Number,
      required: [true, 'Service cost is required'],
      default: 0,
      min: [0, 'Cost cannot be negative']
    },
    serviceCenter: {
      type: String,
      default: 'VoltFix Authorized Care Center',
      trim: true
    },
    nextServiceDate: {
      type: Date
    }
  },
  {
    timestamps: true
  }
);

// Indexes for query performance
serviceLogSchema.index({ bike: 1, serviceDate: -1 });
serviceLogSchema.index({ user: 1, serviceDate: -1 });

module.exports = mongoose.model('ServiceLog', serviceLogSchema);
