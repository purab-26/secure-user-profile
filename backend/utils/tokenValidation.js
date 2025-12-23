const jwt = require('jsonwebtoken');

/**
 * Validates and verifies JWT token
 * @param {string} token - The JWT token to validate
 * @returns {Object|null} - Decoded token payload or null if invalid
 */
function validateToken(token) {
  if (!token) {
    return null;
  }

  try {
    // Remove 'Bearer ' prefix if present
    const actualToken = token.startsWith('Bearer ') ? token.slice(7) : token;
    
    // Verify token with secret
    const decoded = jwt.verify(actualToken, process.env.JWT_SECRET || 'your_super_secret_jwt_key_change_in_production');
    
    return decoded;
  } catch (error) {
    // Token is invalid or expired
    if (error.name === 'TokenExpiredError') {
      throw new Error('Token has expired');
    } else if (error.name === 'JsonWebTokenError') {
      throw new Error('Invalid token');
    } else {
      throw new Error('Token validation failed');
    }
  }
}

/**
 * Middleware function to authenticate requests
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader;

  if (!token) {
    return res.status(401).json({ 
      success: false, 
      message: 'Access token is required' 
    });
  }

  try {
    const decoded = validateToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ 
      success: false, 
      message: error.message || 'Invalid or expired token' 
    });
  }
}

module.exports = {
  validateToken,
  authenticateToken
};

