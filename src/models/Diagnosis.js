const mongoose = require('mongoose');

const diagnosisSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: false,
      default:null
    },
    bike: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Bike',
      default: null
    },
    title: {
      type: String,
      required: [true, 'Diagnosis title/symptom summary is required'],
      trim: true
    },
    applianceType: {
      type: String,
      required: true,
      enum: [
        'E-Bike Battery',
        'Motor/Drive Unit',
        'Controller/BMS',
        'BLDC Motor Controller',
        'Battery Pack',
        'Motor',
        'Charger',
        'Transformer',
        'Circuit Breaker',
        'Inverter',
        'General Electronics',
        'Other'
      ],
      default: 'E-Bike Battery'
    },
    symptomsDescription: {
      type: String,
      required: true
    },
    errorCode: {
      type: String,
      trim: true,
      uppercase: true
    },
    voltageLevel: {
  type: String,
  enum: [
    '48V-72V (e-Bike / Scooter)',
    '36V',
    '48V',
    '52V',
    '72V',
    'Low (12V-120V)',
    'Medium (230V-480V)',
    'High (1kV-35kV)',
    'Ultra High (>35kV)'
  ],
      default: 'Low (12V-120V)'
    },
    aiSolution: {
      problem: String,
      reason: String,
      solution: [String],
      safetyInstructions: String,
      relatedManual: String,
      summary: String,
      steps: [String],
      safetyWarning: String,
      confidenceScore: Number
    },
    vectorEmbeddingId: {
      type: String,
      default: null
    },
    status: {
      type: String,
      enum: ['Pending', 'Resolved', 'Escalated'],
      default: 'Resolved'
    }
  },
  {
    timestamps: true
  }
);

// Indexes for history queries and analytics
diagnosisSchema.index({ user: 1, createdAt: -1 });
diagnosisSchema.index({ bike: 1, createdAt: -1 });
diagnosisSchema.index({ status: 1 });
diagnosisSchema.index({ errorCode: 1 });

module.exports = mongoose.model('Diagnosis', diagnosisSchema);
