const mongoose = require('mongoose');

const partSchema = new mongoose.Schema(
  {
    partNumber: {
      type: String,
      required: [true, 'Part number is required'],
      unique: true,
      trim: true,
      uppercase: true
    },
    name: {
      type: String,
      required: [true, 'Part name is required'],
      trim: true
    },
    brand: {
      type: String,
      default: 'VoltFix',
      trim: true
    },
    voltage: {
      type: String,
      default: '48V',
      trim: true
    },
    compatibility: {
      type: String,
      required: [true, 'Compatibility specification is required'],
      trim: true
    },
    price: {
      type: Number,
      required: [true, 'Part price is required'],
      min: [0, 'Price cannot be negative']
    },
    description: {
      type: String,
      required: [true, 'Part description is required'],
      trim: true
    },
    image: {
      type: String,
      default: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop'
    },
    compatibleModels: {
      type: [String],
      default: []
    },
    compatibleMotorBrands: {
      type: [String],
      default: []
    },
    category: {
      type: String,
      required: true,
      enum: [
        'Battery Cell',
        'BMS Board',
        'Motor Assembly',
        'Motor Controller',
        'Display Unit',
        'Brake Pad/Sensor',
        'Wiring Harness',
        'Charger',
        'Miscellaneous'
      ],
      default: 'Battery Cell'
    },
    stockQuantity: {
      type: Number,
      required: true,
      default: 10,
      min: [0, 'Stock quantity cannot be negative']
    },
    supplier: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true
  }
);

// Indexes for inventory and semantic text search
partSchema.index({ compatibleModels: 1 });
partSchema.index({ compatibleMotorBrands: 1 });
partSchema.index({ category: 1 });
partSchema.index({ name: 'text', description: 'text', brand: 'text', compatibility: 'text' });

module.exports = mongoose.model('Part', partSchema);
