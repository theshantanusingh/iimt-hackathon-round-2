const express = require('express');
const router = express.Router();
const Submission = require('../models/Submission');

router.get('/', async (req, res) => {
  try {
    const leaderboard = await Submission.aggregate([
      { $match: { status: 'approved' } },
      { $group: { _id: '$team', totalPoints: { $sum: 1 } } },
      { $lookup: { from: 'teams', localField: '_id', foreignField: '_id', as: 'team' } },
      { $unwind: '$team' },
      { $project: { teamName: '$team.teamName', members: '$team.members', totalPoints: 1 } },
      { $sort: { totalPoints: -1 } }
    ]);
    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;