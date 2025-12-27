const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '30d'
  });
};

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    console.log('=== Registration Attempt ===');
    console.log('Username:', username);
    console.log('Email:', email);

    // Check if user exists
    const userExists = await User.findOne({ $or: [{ email }, { username }] });

    if (userExists) {
      if (userExists.email === email) {
        console.log('Email already registered');
        return res.status(400).json({ 
          message: 'An account with this email already exists. Please login or use a different email.',
          field: 'email'
        });
      }
      if (userExists.username === username) {
        console.log('Username already taken');
        return res.status(400).json({ 
          message: 'This username is already taken. Please choose a different username.',
          field: 'username'
        });
      }
    }

    console.log('Creating new user...');

    // Create user
    const user = await User.create({
      username,
      email,
      password
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        username: user.username,
        email: user.email,
        profilePhoto: user.profilePhoto,
        token: generateToken(user._id)
      });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { emailOrUsername, password } = req.body;
    
    console.log('=== Login Attempt ===');
    console.log('Email/Username:', emailOrUsername);
    console.log('Password provided:', !!password);

    // Find user by email or username
    const user = await User.findOne({
      $or: [{ email: emailOrUsername }, { username: emailOrUsername }]
    }).select('+password');

    console.log('User found:', !!user);
    if (user) {
      console.log('User email:', user.email);
      console.log('User username:', user.username);
    }

    if (!user) {
      console.log('User not found');
      return res.status(401).json({ message: 'Invalid credentials - user not found' });
    }

    // Check password
    console.log('Comparing password...');
    const isMatch = await user.comparePassword(password);
    console.log('Password match:', isMatch);

    if (!isMatch) {
      console.log('Password does not match');
      return res.status(401).json({ message: 'Invalid credentials - wrong password' });
    }

    console.log('Login successful!');
    res.json({
      _id: user._id,
      username: user.username,
      email: user.email,
      profilePhoto: user.profilePhoto,
      token: generateToken(user._id)
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
  res.json({
    _id: req.user._id,
    username: req.user.username,
    email: req.user.email,
    profilePhoto: req.user.profilePhoto
  });
};