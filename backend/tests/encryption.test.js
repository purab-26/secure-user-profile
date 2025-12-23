const { encrypt, decrypt } = require('../utils/encryption');

describe('Encryption Utilities', () => {
  const originalEnv = process.env.ENCRYPTION_KEY;

  beforeEach(() => {
    // Set a consistent encryption key for testing
    process.env.ENCRYPTION_KEY = 'test_encryption_key_32_characters!!';
  });

  afterEach(() => {
    // Restore original environment
    if (originalEnv) {
      process.env.ENCRYPTION_KEY = originalEnv;
    } else {
      delete process.env.ENCRYPTION_KEY;
    }
  });

  describe('encrypt', () => {
    test('should encrypt a string successfully', () => {
      const plainText = '123456789012';
      const encrypted = encrypt(plainText);
      
      expect(encrypted).toBeTruthy();
      expect(typeof encrypted).toBe('string');
      expect(encrypted).not.toBe(plainText);
      expect(encrypted).toContain(':'); // IV separator
    });

    test('should return null for null input', () => {
      const encrypted = encrypt(null);
      expect(encrypted).toBeNull();
    });

    test('should return null for undefined input', () => {
      const encrypted = encrypt(undefined);
      expect(encrypted).toBeNull();
    });

    test('should encrypt different strings differently', () => {
      const text1 = '123456789012';
      const text2 = '987654321098';
      
      const encrypted1 = encrypt(text1);
      const encrypted2 = encrypt(text2);
      
      expect(encrypted1).not.toBe(encrypted2);
    });

    test('should produce different encrypted values for same input (due to random IV)', () => {
      const plainText = '123456789012';
      const encrypted1 = encrypt(plainText);
      const encrypted2 = encrypt(plainText);
      
      // Should be different due to random IV
      expect(encrypted1).not.toBe(encrypted2);
    });
  });

  describe('decrypt', () => {
    test('should decrypt encrypted string successfully', () => {
      const plainText = '123456789012';
      const encrypted = encrypt(plainText);
      const decrypted = decrypt(encrypted);
      
      expect(decrypted).toBe(plainText);
    });

    test('should return null for null input', () => {
      const decrypted = decrypt(null);
      expect(decrypted).toBeNull();
    });

    test('should return null for undefined input', () => {
      const decrypted = decrypt(undefined);
      expect(decrypted).toBeNull();
    });

    test('should decrypt various Aadhaar ID formats correctly', () => {
      const testCases = [
        '123456789012',
        '987654321098',
        '111122223333',
        '000011112222'
      ];

      testCases.forEach(aadhaarId => {
        const encrypted = encrypt(aadhaarId);
        const decrypted = decrypt(encrypted);
        expect(decrypted).toBe(aadhaarId);
      });
    });

    test('should throw error for invalid encrypted format', () => {
      expect(() => {
        decrypt('invalid_encrypted_string');
      }).toThrow();
    });

    test('should throw error for corrupted encrypted data', () => {
      expect(() => {
        decrypt('abcdef123456:corrupted_data_here');
      }).toThrow();
    });

    test('should handle round-trip encryption/decryption', () => {
      const originalText = '123456789012';
      const encrypted = encrypt(originalText);
      const decrypted = decrypt(encrypted);
      
      expect(decrypted).toBe(originalText);
    });

    test('should handle empty string', () => {
      const plainText = '';
      const encrypted = encrypt(plainText);
      const decrypted = decrypt(encrypted);
      
      expect(decrypted).toBe(plainText);
    });
  });

  describe('Integration: Encrypt-Decrypt Cycle', () => {
    test('should maintain data integrity through encrypt-decrypt cycle', () => {
      const testData = [
        '123456789012',
        'Aadhaar123456',
        '987654321098',
        'Special@#$%Chars'
      ];

      testData.forEach(data => {
        const encrypted = encrypt(data);
        const decrypted = decrypt(encrypted);
        expect(decrypted).toBe(data);
      });
    });

    test('should handle long strings', () => {
      const longString = 'A'.repeat(1000);
      const encrypted = encrypt(longString);
      const decrypted = decrypt(encrypted);
      
      expect(decrypted).toBe(longString);
    });
  });
});

