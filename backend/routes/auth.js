const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Team = require('../models/Team');

const router = express.Router();

// POST /register
router.post('/register', async (req, res) => {
  try {
    const { teamName, members, password } = req.body;
    if (!teamName || !members || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newTeam = new Team({
      teamName,
      members,
      password: hashedPassword
    });
    await newTeam.save();
    res.status(201).json({ message: 'Team registered successfully' });
  } catch (error) {
    if (error.code === 11000) {
      res.status(400).json({ message: 'Team name already exists' });
    } else {
      res.status(500).json({ message: 'Server error' });
    }
  }
});

// POST /login
router.post('/login', async (req, res) => {
  try {
    const { teamName, password } = req.body;
    if (!teamName || !password) {
      return res.status(400).json({ message: 'Team name and password are required' });
    }
    const team = await Team.findOne({ teamName });
    if (!team) {
      return res.status(400).json({ message: 'Invalid team name or password' });
    }
    const isMatch = await bcrypt.compare(password, team.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid team name or password' });
    }
    const token = jwt.sign({ id: team._id, teamName: team.teamName }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, isAdmin: team.isAdmin });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;