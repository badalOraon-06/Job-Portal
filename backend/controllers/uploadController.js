const Profile = require('../models/Profile');
const Company = require('../models/Company');
const path = require('path');
const fs = require('fs');

// @desc    Upload resume
// @route   POST /api/upload/resume
// @access  Private (Job Seeker)
const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a file' });
    }

    // Update profile with resume path
    const profile = await Profile.findOneAndUpdate(
      { user: req.user._id },
      { resume: `/uploads/resumes/${req.file.filename}` },
      { new: true, upsert: true }
    );

    res.json({
      message: 'Resume uploaded successfully',
      filePath: `/uploads/resumes/${req.file.filename}`,
      profile,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Upload company logo
// @route   POST /api/upload/logo
// @access  Private (Recruiter)
const uploadLogo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a file' });
    }

    // Update company with logo path
    const company = await Company.findOneAndUpdate(
      { user: req.user._id },
      { logo: `/uploads/logos/${req.file.filename}` },
      { new: true, upsert: true }
    );

    res.json({
      message: 'Logo uploaded successfully',
      filePath: `/uploads/logos/${req.file.filename}`,
      company,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete file
// @route   DELETE /api/upload/:type/:filename
// @access  Private
const deleteFile = async (req, res) => {
  try {
    const { type, filename } = req.params;
    const filePath = path.join(__dirname, '..', 'uploads', type, filename);

    // Check if file exists
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      res.json({ message: 'File deleted successfully' });
    } else {
      res.status(404).json({ message: 'File not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { uploadResume, uploadLogo, deleteFile };