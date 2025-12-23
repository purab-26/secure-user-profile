const crypto = require('crypto');

// Generate a 32-byte (64 hex characters) key if not provided
const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || crypto.randomBytes(32).toString('hex');
const ALGORITHM = 'aes-256-cbc';
const IV_LENGTH = 16; // For AES, this is always 16

/**
 * Get the encryption key as a 32-byte buffer
 */
function getKeyBuffer() {
  // If ENCRYPTION_KEY is hex (64 chars = 32 bytes), convert from hex
  // Otherwise, treat as UTF-8 and pad/truncate to 32 bytes
  if (ENCRYPTION_KEY.length === 64 && /^[0-9a-fA-F]+$/.test(ENCRYPTION_KEY)) {
    // Hex string - convert to buffer
    return Buffer.from(ENCRYPTION_KEY, 'hex');
  } else {
    // UTF-8 string - pad or truncate to 32 bytes
    const keyStr = ENCRYPTION_KEY.padEnd(32, '0').slice(0, 32);
    return Buffer.from(keyStr, 'utf8');
  }
}

/**
 * Encrypts sensitive data using AES-256-CBC
 * @param {string} text - The text to encrypt
 * @returns {string} - Encrypted text in format: iv:encryptedData
 */
function encrypt(text) {
  if (text === null || text === undefined) return null;
  
  const key = getKeyBuffer();
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGORITHM, key, iv);
  
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  
  return iv.toString('hex') + ':' + encrypted;
}

/**
 * Decrypts sensitive data using AES-256-CBC
 * @param {string} encryptedText - The encrypted text in format: iv:encryptedData
 * @returns {string} - Decrypted text
 */
function decrypt(encryptedText) {
  if (!encryptedText) return null;
  
  try {
    const key = getKeyBuffer();
    const textParts = encryptedText.split(':');
    const iv = Buffer.from(textParts.shift(), 'hex');
    const encrypted = textParts.join(':');
    
    const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  } catch (error) {
    throw new Error('Decryption failed: ' + error.message);
  }
}

module.exports = {
  encrypt,
  decrypt
};

