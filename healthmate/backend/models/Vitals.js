const mongoose = require('mongoose');

const vitalsSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    bloodPressure: {
      systolic: Number,
      diastolic: Number,
    },
    sugar: Number,
    weight: Number,
    height: Number,
    temperature: Number,
    heartRate: Number,
    notes: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Vitals', vitalsSchema);