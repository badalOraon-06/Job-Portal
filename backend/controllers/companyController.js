const Company = require('../models/Company');

// @desc    Get current user's company
// @route   GET /api/company/me
// @access  Private (Recruiter only)
const getMyCompany = async (req, res) => {
  try {
    const company = await Company.findOne({ user: req.user._id }).populate(
      'user',
      'name email'
    );

    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    res.json(company);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create or update company
// @route   POST /api/company
// @access  Private (Recruiter only)
const createOrUpdateCompany = async (req, res) => {
  try {
    const companyFields = {
      user: req.user._id,
      ...req.body,
    };

    let company = await Company.findOne({ user: req.user._id });

    if (company) {
      // Update
      company = await Company.findOneAndUpdate(
        { user: req.user._id },
        { $set: companyFields },
        { new: true }
      );
      return res.json(company);
    }

    // Create
    company = await Company.create(companyFields);
    res.status(201).json(company);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get company by user ID
// @route   GET /api/company/user/:userId
// @access  Public
const getCompanyByUserId = async (req, res) => {
  try {
    const company = await Company.findOne({
      user: req.params.userId,
    }).populate('user', 'name email');

    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    res.json(company);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getMyCompany,
  createOrUpdateCompany,
  getCompanyByUserId,
};