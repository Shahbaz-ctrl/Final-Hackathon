const express = require('express');
const {
  uploadFile,
  getUserFiles,
  getFileWithInsight,
  deleteFile,
} = require('../controllers/fileController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.post('/upload', protect, upload.single('file'), uploadFile);
router.get('/', protect, getUserFiles);
router.get('/:id', protect, getFileWithInsight);
router.delete('/:id', protect, deleteFile);

module.exports = router;