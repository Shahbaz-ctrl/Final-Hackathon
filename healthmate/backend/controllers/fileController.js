const File = require('../models/File');
const AiInsight = require('../models/AiInsight');
const cloudinary = require('cloudinary').v2;
const { getGeminiInsight } = require('../utils/geminiService');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

exports.uploadFile = async (req, res) => {
  try {
    const { reportType, testDate, notes } = req.body;
    const file = req.file;

    if (!file) {
      return res.status(400).json({ message: 'No file provided' });
    }

    // Upload to Cloudinary
    const uploadResult = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          resource_type: 'auto',
          folder: 'healthmate_reports',
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      uploadStream.end(file.buffer);
    });

    // Save file metadata
    const newFile = await File.create({
      userId: req.userId,
      filename: file.originalname,
      fileUrl: uploadResult.secure_url,
      publicId: uploadResult.public_id,
      reportType,
      testDate: testDate || Date.now(),
      notes,
    });

    // Get Gemini insights
    try {
      const insights = await getGeminiInsight(file.buffer, file.mimetype);

      await AiInsight.create({
        userId: req.userId,
        fileId: newFile._id,
        ...insights,
        disclaimer:
          'AI is for understanding only, not for medical advice. Always consult your doctor.',
      });
    } catch (geminiError) {
      console.log('Gemini analysis failed, but file saved:', geminiError);
    }

    res.status(201).json({
      success: true,
      message: 'File uploaded successfully',
      file: newFile,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUserFiles = async (req, res) => {
  try {
    const files = await File.find({ userId: req.userId }).sort({
      uploadDate: -1,
    });
    res.json({ success: true, files });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getFileWithInsight = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);

    if (!file || file.userId.toString() !== req.userId) {
      return res.status(404).json({ message: 'File not found' });
    }

    const insight = await AiInsight.findOne({ fileId: file._id });

    res.json({ success: true, file, insight });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteFile = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);

    if (!file || file.userId.toString() !== req.userId) {
      return res.status(404).json({ message: 'File not found' });
    }

    // Delete from Cloudinary
    await cloudinary.uploader.destroy(file.publicId);

    await File.findByIdAndDelete(req.params.id);
    await AiInsight.deleteOne({ fileId: file._id });

    res.json({ success: true, message: 'File deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};