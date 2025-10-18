const Vitals = require('../models/Vitals');

exports.addVitals = async (req, res) => {
  try {
    const { date, bloodPressure, sugar, weight, height, temperature, heartRate, notes } =
      req.body;

    const vitals = await Vitals.create({
      userId: req.userId,
      date: date || Date.now(),
      bloodPressure,
      sugar,
      weight,
      height,
      temperature,
      heartRate,
      notes,
    });

    res.status(201).json({ success: true, vitals });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUserVitals = async (req, res) => {
  try {
    const vitals = await Vitals.find({ userId: req.userId }).sort({ date: -1 });
    res.json({ success: true, vitals });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getVitalById = async (req, res) => {
  try {
    const vital = await Vitals.findById(req.params.id);

    if (!vital || vital.userId.toString() !== req.userId) {
      return res.status(404).json({ message: 'Vital not found' });
    }

    res.json({ success: true, vital });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateVital = async (req, res) => {
  try {
    let vital = await Vitals.findById(req.params.id);

    if (!vital || vital.userId.toString() !== req.userId) {
      return res.status(404).json({ message: 'Vital not found' });
    }

    vital = await Vitals.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.json({ success: true, vital });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteVital = async (req, res) => {
  try {
    const vital = await Vitals.findById(req.params.id);

    if (!vital || vital.userId.toString() !== req.userId) {
      return res.status(404).json({ message: 'Vital not found' });
    }

    await Vitals.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Vital deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};