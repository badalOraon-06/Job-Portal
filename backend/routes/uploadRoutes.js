const express = require('express');
const {
  uploadResume,
  uploadLogo,
  deleteFile,
} = require('../controllers/uploadController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.post(
  '/resume',
  protect,
  authorize('jobseeker'),
  upload.single('resume'),
  uploadResume
);

router.post(
  '/logo',
  protect,
  authorize('recruiter'),
  upload.single('logo'),
  uploadLogo
);

router.delete('/:type/:filename', protect, deleteFile);

module.exports = router;