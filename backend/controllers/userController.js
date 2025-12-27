const User = require('../models/User');
const BlogPost = require('../models/BlogPost');
const { uploadToImgBB } = require('../utils/imgbbUpload');

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const posts = await BlogPost.find({ author: req.user._id })
      .sort({ createdAt: -1 });

    res.json({
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
        profilePhoto: user.profilePhoto,
        createdAt: user.createdAt
      },
      posts
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('+password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const { username, email, currentPassword, newPassword } = req.body;

    // Update username and email
    if (username) user.username = username;
    if (email) user.email = email;

    // Handle profile photo upload
    if (req.file) {
      const imageName = `profile-${req.user._id}-${Date.now()}`;
      const uploadResult = await uploadToImgBB(req.file.buffer, imageName);

      if (uploadResult.success) {
        user.profilePhoto = uploadResult.url;
      } else {
        return res.status(400).json({ message: 'Profile photo upload failed: ' + uploadResult.error });
      }
    }

    // Update password if provided
    if (newPassword) {
      if (!currentPassword) {
        return res.status(400).json({
          message: 'Please provide current password'
        });
      }

      const isMatch = await user.comparePassword(currentPassword);
      if (!isMatch) {
        return res.status(401).json({ message: 'Current password is incorrect' });
      }

      user.password = newPassword;
    }

    await user.save();

    res.json({
      _id: user._id,
      username: user.username,
      email: user.email,
      profilePhoto: user.profilePhoto
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get user by ID (Public)
// @route   GET /api/users/:id
// @access  Public
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      _id: user._id,
      username: user.username,
      email: user.email,
      profilePhoto: user.profilePhoto,
      createdAt: user.createdAt
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};