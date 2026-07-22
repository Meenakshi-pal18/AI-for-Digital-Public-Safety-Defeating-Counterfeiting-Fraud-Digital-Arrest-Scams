import User from '../models/User.js';
import Report from '../models/Report.js';

export const getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json({ users });
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch users' });
  }
};

export const getAdminStats = async (req, res) => {
  try {
    const reports = await Report.countDocuments();
    const users = await User.countDocuments();
    res.json({ stats: { reports, users } });
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch stats' });
  }
};
