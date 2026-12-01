const mongoose = require('mongoose');

const batteryLogSchema = new mongoose.Schema(
  {
    bike: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Bike',
      required: [true, 'Associated bike ID is required']
    },
    batterySerial: {
      type: String,
      trim: true
    },
    voltage: {
      type: Number,
      required: true
    },
    current: {
      type: Number,
      default: 0
    },
    temperature: {
      type: Number,
      required: true
    },
    stateOfCharge: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    },
    stateOfHealth: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    },
    cellVoltages: {
      type: [Number],
      default: []
    },
    chargeCycles: {
      type: Number,
      required: true
    },
    faultCodes: {
      type: [String],
      default: []
    },
    recordedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

// High performance compound indexes for telemetry retrieval
batteryLogSchema.index({ bike: 1, recordedAt: -1 });
batteryLogSchema.index({ stateOfHealth: 1 });
batteryLogSchema.index({ recordedAt: -1 });

module.exports = mongoose.model('BatteryLog', batteryLogSchema);
