const mongoose = require('mongoose');

const aiInsightSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    fileId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'File',
      required: true,
    },
    summary: String,
    summaryUrdu: String,
    abnormalValues: [
      {
        parameter: String,
        value: String,
        status: String,
      },
    ],
    doctorQuestions: [String],
    foodsToAvoid: [String],
    recommendedFoods: [String],
    homeRemedies: [String],
    disclaimer: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('AiInsight', aiInsightSchema);