import Report from '../models/Report.js';

export const createReport = async (req, res) => {
  try {
    const { description, phoneNumber, upiId, website, category } = req.body;
    const report = await Report.create({ user: req.user?._id, description, phoneNumber, upiId, website, category });
    res.status(201).json({ report });
  } catch (error) {
    res.status(500).json({ message: 'Report creation failed' });
  }
};

export const getReports = async (req, res) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 });
    res.json({ reports });
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch reports' });
  }
};

export const deleteReport = async (req, res) => {
  try {
    await Report.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ message: 'Delete failed' });
  }
};
