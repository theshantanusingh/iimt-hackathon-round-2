const { verifyToken } = require('./auth');
const Team = require('../models/Team');

const verifyAdmin = async (req, res, next) => {
  verifyToken(req, res, async () => {
    try {
      const team = await Team.findById(req.user.id);
      if (!team || !team.isAdmin) {
        return res.status(403).json({ message: 'Access denied. Admin privileges required.' });
      }
      next();
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  });
};

module.exports = { verifyAdmin };