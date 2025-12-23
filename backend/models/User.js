const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { encrypt, decrypt } = require('../utils/encryption');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  phoneNumber: {
    type: String,
    trim: true
  },
  aadhaarId: {
    type: String,
    required: true,
    // This will store encrypted value
  },
  dateOfBirth: {
    type: Date
  },
  address: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Encrypt Aadhaar ID before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('aadhaarId')) return next();
  
  try {
    if (this.aadhaarId && !this.aadhaarId.includes(':')) {
      // Only encrypt if not already encrypted (doesn't contain ':')
      this.aadhaarId = encrypt(this.aadhaarId);
    }
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Method to get decrypted Aadhaar ID
userSchema.methods.getDecryptedAadhaarId = function() {
  const { decrypt } = require('../utils/encryption');
  try {
    return decrypt(this.aadhaarId);
  } catch (error) {
    throw new Error('Failed to decrypt Aadhaar ID');
  }
};

// Method to return user data without sensitive fields
userSchema.methods.toJSON = function() {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model('User', userSchema);

