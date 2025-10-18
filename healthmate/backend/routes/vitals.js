const express = require('express');
const {
  addVitals,
  getUserVitals,
  getVitalById,
  updateVital,
  deleteVital,
} = require('../controllers/vitalsController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, addVitals);
router.get('/', protect, getUserVitals);
router.get('/:id', protect, getVitalById);
router.put('/:id', protect, updateVital);
router.delete('/:id', protect, deleteVital);

module.exports = router;