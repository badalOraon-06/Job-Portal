const express = require('express');
const {
  getMyCompany,
  createOrUpdateCompany,
  getCompanyByUserId,
} = require('../controllers/companyController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/me', protect, authorize('recruiter'), getMyCompany);
router.post('/', protect, authorize('recruiter'), createOrUpdateCompany);
router.get('/user/:userId', getCompanyByUserId);

module.exports = router;