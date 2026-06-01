const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/user');

// SIGNUP
router.post('/signup', async (req, res) => {
  try {
    console.log('📩 Signup Request Received:', req.body);
    
    const { industryName, industryType, companySize, email, password } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    console.log('🔍 Existing user check done');
    
    if (existingUser) {
      return res.status(400).json({ message: '❌ Email already registered!' });
    }

    // Create user
    const user = new User({
      industryName,
      industryType,
      companySize,
      email,
      password,
      role: 'industry'
    });

    console.log('👤 User object created');
    await user.save();
    console.log('✅ User saved successfully');

    // Generate token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    console.log('🔑 Token generated');

    res.status(201).json({
      message: '✅ Registration Successful!',
      token,
      user: {
        id: user._id,
        industryName: user.industryName,
        industryType: user.industryType,
        companySize: user.companySize,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    console.log('❌ Signup Error Details:', error);
    res.status(500).json({ 
      message: '❌ Signup failed!', 
      error: error.message 
    });
  }
});
// LOGIN
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: '❌ User not found!' });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: '❌ Invalid password!' });
    }

    // Generate token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(200).json({
      message: '✅ Login Successful!',
      token,
      user: {
        id: user._id,
        industryName: user.industryName,
        industryType: user.industryType,
        companySize: user.companySize,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    res.status(500).json({ message: '❌ Login failed!', error });
  }
});

module.exports = router;