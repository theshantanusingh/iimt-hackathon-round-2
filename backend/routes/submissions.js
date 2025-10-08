const express = require('express');
const multer = require('multer');
const Submission = require('../models/Submission');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const fileFilter = (req, file, cb) => {
  // Allow certain file types
  const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx|txt/;
  const extname = allowedTypes.test(file.originalname.toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);
  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Invalid file type'));
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// POST /submit
router.post('/submit', verifyToken, upload.array('files', 10), async (req, res) => {
  try {
    const { taskTitle, links } = req.body;
    if (!taskTitle) {
      return res.status(400).json({ message: 'taskTitle is required' });
    }
    const files = req.files ? req.files.map(file => file.path) : [];
    const submission = new Submission({
      team: req.user.id,
      taskTitle,
      files,
      links: links || []
    });
    await submission.save();
    res.status(201).json({ message: 'Submission created successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET /my-submissions
router.get('/my-submissions', verifyToken, async (req, res) => {
  try {
    const submissions = await Submission.find({ team: req.user.id }).populate('team');
    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;