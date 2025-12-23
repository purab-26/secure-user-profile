const jwt = require('jsonwebtoken');
const { validateToken } = require('../utils/tokenValidation');

describe('Token Validation', () => {
  const secret = 'test_secret_key';
  const originalEnv = process.env.JWT_SECRET;

  beforeEach(() => {
    process.env.JWT_SECRET = secret;
  });

  afterEach(() => {
    if (originalEnv) {
      process.env.JWT_SECRET = originalEnv;
    } else {
      delete process.env.JWT_SECRET;
    }
  });

  test('should validate a valid token', () => {
    const payload = { userId: '12345' };
    const token = jwt.sign(payload, secret, { expiresIn: '1h' });
    
    const decoded = validateToken(token);
    
    expect(decoded).toBeTruthy();
    expect(decoded.userId).toBe('12345');
  });

  test('should handle token with Bearer prefix', () => {
    const payload = { userId: '12345' };
    const token = jwt.sign(payload, secret, { expiresIn: '1h' });
    const bearerToken = `Bearer ${token}`;
    
    const decoded = validateToken(bearerToken);
    
    expect(decoded).toBeTruthy();
    expect(decoded.userId).toBe('12345');
  });

  test('should return null for null token', () => {
    const decoded = validateToken(null);
    expect(decoded).toBeNull();
  });

  test('should throw error for expired token', () => {
    const payload = { userId: '12345' };
    const token = jwt.sign(payload, secret, { expiresIn: '-1h' });
    
    expect(() => {
      validateToken(token);
    }).toThrow('Token has expired');
  });

  test('should throw error for invalid token', () => {
    const invalidToken = 'invalid.token.here';
    
    expect(() => {
      validateToken(invalidToken);
    }).toThrow();
  });

  test('should throw error for token signed with wrong secret', () => {
    const payload = { userId: '12345' };
    const token = jwt.sign(payload, 'wrong_secret', { expiresIn: '1h' });
    
    expect(() => {
      validateToken(token);
    }).toThrow();
  });
});

