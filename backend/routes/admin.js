const express = require('express');
const Submission = require('../models/Submission');
const { verifyAdmin } = require('../middleware/admin');

const router = express.Router();

// GET /pending-submissions
router.get('/pending-submissions', verifyAdmin, async (req, res) => {
  try {
    const submissions = await Submission.find({ status: 'pending' }).populate('team');
    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// PUT /approve/:id
router.put('/approve/:id', verifyAdmin, async (req, res) => {
  try {
    const submission = await Submission.findByIdAndUpdate(
      req.params.id,
      { status: 'approved' },
      { new: true }
    );
    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }
    res.json({ message: 'Submission approved successfully', submission });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// PUT /reject/:id
router.put('/reject/:id', verifyAdmin, async (req, res) => {
  try {
    const submission = await Submission.findByIdAndUpdate(
      req.params.id,
      { status: 'rejected' },
      { new: true }
    );
    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }
    res.json({ message: 'Submission rejected successfully', submission });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;