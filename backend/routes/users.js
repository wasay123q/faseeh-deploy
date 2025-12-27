const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, getUserById } = require('../controllers/userController');
const { protect } = require('../middleware/auth');
const upload = require('../config/multer');

router.route('/profile')
  .get(protect, getProfile)
  .put(protect, upload.single('profilePhoto'), updateProfile);

router.get('/:id', getUserById);

module.exports = router;