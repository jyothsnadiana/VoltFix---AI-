const mongoose = require('mongoose');

const bikeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Bike user/owner is required']
    },
    brand: {
      type: String,
      required: [true, 'Bike brand is required'],
      trim: true
    },
    model: {
      type: String,
      required: [true, 'Bike model is required'],
      trim: true
    },
    year: {
      type: Number,
      required: [true, 'Manufacturing year is required'],
      min: [1990, 'Year must be valid']
    },
    batteryCapacity: {
      type: Number,
      required: [true, 'Battery capacity (Ah or kWh) is required'],
      min: [0, 'Battery capacity cannot be negative']
    },
    voltage: {
      type: Number,
      required: [true, 'System voltage (V) is required'],
      min: [0, 'Voltage cannot be negative']
    },
    motorType: {
      type: String,
      required: [true, 'Motor type is required'],
      trim: true
    },
    mileage: {
      type: Number,
      default: 0,
      min: [0, 'Mileage cannot be negative']
    },
    vinNumber: {
      type: String,
      trim: true,
      uppercase: true,
      default: ''
    },
    purchaseDate: {
      type: Date,
      default: Date.now
    },
    batteryAge: {
      type: Number,
      default: 0,
      min: [0, 'Battery age cannot be negative']
    },
    warrantyExpiry: {
      type: Date
    },
    lastServiceDate: {
      type: Date
    }
  },
  {
    timestamps: true
  }
);

// Indexes for fast lookup
bikeSchema.index({ user: 1 });
bikeSchema.index({ brand: 1, model: 1 });

module.exports = mongoose.model('Bike', bikeSchema);
