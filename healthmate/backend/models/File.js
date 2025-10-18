const mongoose = require('mongoose');

const fileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    filename: String,
    fileUrl: String,
    publicId: String, // For Cloudinary
    reportType: {
      type: String,
      enum: ['Blood Test', 'X-Ray', 'Ultrasound', 'CT Scan', 'Other'],
      required: true,
    },
    uploadDate: {
      type: Date,
      default: Date.now,
    },
    testDate: Date,
    notes: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('File', fileSchema);