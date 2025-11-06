const express = require('express');
const {
  getMyProfile,
  createOrUpdateProfile,
  getProfileByUserId,
  deleteProfile,
} = require('../controllers/profileController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/me', protect, authorize('jobseeker'), getMyProfile);
router.post('/', protect, authorize('jobseeker'), createOrUpdateProfile);
router.get('/user/:userId', getProfileByUserId);
router.delete('/', protect, authorize('jobseeker'), deleteProfile);

module.exports = router;