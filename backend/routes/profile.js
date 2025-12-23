const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const { authenticateToken } = require('../utils/tokenValidation');
const User = require('../models/User');

// Get user profile (requires authentication)
router.get('/me', authenticateToken, async (req, res) => {
  try {
    // Check if MongoDB is connected
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database connection unavailable. Please ensure MongoDB is running.',
        error: 'MongoDB not connected'
      });
    }

    const user = await User.findById(req.user.userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Get decrypted Aadhaar ID
    let decryptedAadhaarId;
    try {
      decryptedAadhaarId = user.getDecryptedAadhaarId();
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Failed to decrypt Aadhaar ID',
        error: error.message
      });
    }

    // Return user profile with decrypted Aadhaar ID
    res.json({
      success: true,
      profile: {
        id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phoneNumber: user.phoneNumber,
        aadhaarId: decryptedAadhaarId,
        dateOfBirth: user.dateOfBirth,
        address: user.address,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      }
    });
  } catch (error) {
    console.error('Profile fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching profile',
      error: error.message
    });
  }
});

module.exports = router;

