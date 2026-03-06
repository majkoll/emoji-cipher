/**
 * Tests for emoji cipher functionality
 */

import { EmojiCipher, encode, decode } from './cipher';

describe('EmojiCipher', () => {
  describe('Basic encoding/decoding', () => {
    it('should encode a simple message', () => {
      const cipher = new EmojiCipher();
      const message = 'hello';
      const encoded = cipher.encode(message);

      expect(encoded).toBeTruthy();
      expect(encoded).not.toBe(message);
      expect(encoded.length).toBeGreaterThan(0);
    });

    it('should decode an encoded message', () => {
      const cipher = new EmojiCipher();
      const message = 'hello';
      const encoded = cipher.encode(message);
      const decoded = cipher.decode(encoded);

      expect(decoded).toBe(message);
    });

    it('should handle uppercase letters', () => {
      const cipher = new EmojiCipher();
      const message = 'Hello World';
      const encoded = cipher.encode(message);
      const decoded = cipher.decode(encoded);

      expect(decoded).toBe(message);
    });

    it('should handle numbers', () => {
      const cipher = new EmojiCipher();
      const message = '12345';
      const encoded = cipher.encode(message);
      const decoded = cipher.decode(encoded);

      expect(decoded).toBe(message);
    });

    it('should handle punctuation', () => {
      const cipher = new EmojiCipher();
      const message = 'Hello, World!';
      const encoded = cipher.encode(message);
      const decoded = cipher.decode(encoded);

      expect(decoded).toBe(message);
    });

    it('should handle mixed content', () => {
      const cipher = new EmojiCipher();
      const message = 'Test123!@#';
      const encoded = cipher.encode(message);
      const decoded = cipher.decode(encoded);

      expect(decoded).toBe(message);
    });

    it('should handle empty string', () => {
      const cipher = new EmojiCipher();
      const message = '';
      const encoded = cipher.encode(message);
      const decoded = cipher.decode(encoded);

      expect(encoded).toBe('');
      expect(decoded).toBe('');
    });
  });

  describe('Different alphabets', () => {
    it('should encode with default alphabet', () => {
      const cipher = new EmojiCipher('default');
      const message = 'test';
      const encoded = cipher.encode(message);

      expect(encoded).toBe('🌳🦅⭐🌳');
    });

    it('should encode with fun alphabet', () => {
      const cipher = new EmojiCipher('fun');
      const message = 'test';
      const encoded = cipher.encode(message);

      expect(encoded).toBe('🎳🎁🎰🎳');
    });

    it('should encode with animal alphabet', () => {
      const cipher = new EmojiCipher('animal');
      const message = 'cat';
      const encoded = cipher.encode(message);

      expect(encoded).toBe('🐈🐜🐅');
    });

    it('should decode with matching alphabet', () => {
      const cipher = new EmojiCipher('fun');
      const message = 'hello';
      const encoded = cipher.encode(message);
      const decoded = cipher.decode(encoded);

      expect(decoded).toBe(message);
    });

    it('should fail to decode with wrong alphabet', () => {
      const encoder = new EmojiCipher('default');
      const decoder = new EmojiCipher('fun');

      const message = 'hello';
      const encoded = encoder.encode(message);
      const decoded = decoder.decode(encoded);

      expect(decoded).not.toBe(message);
    });
  });

  describe('Options', () => {
    it('should preserve unknown characters by default', () => {
      const cipher = new EmojiCipher();
      const message = 'hello 世界';
      const encoded = cipher.encode(message);
      const decoded = cipher.decode(encoded);

      expect(decoded).toContain('世界');
    });

    it('should skip unknown characters when preserveUnknown is false', () => {
      const cipher = new EmojiCipher();
      const message = 'hello 世界';
      const encoded = cipher.encode(message, { preserveUnknown: false });
      const decoded = cipher.decode(encoded);

      expect(decoded).not.toContain('世界');
      expect(decoded).toContain('hello');
    });

    it('should throw in strict mode with unknown emojis', () => {
      const cipher = new EmojiCipher();
      const badEmoji = '🚀🛸👽';

      expect(() => {
        cipher.decode(badEmoji, { strict: true });
      }).toThrow();
    });

    it('should not throw in non-strict mode with unknown emojis', () => {
      const cipher = new EmojiCipher();
      const badEmoji = '🚀🛸👽';

      expect(() => {
        cipher.decode(badEmoji, { strict: false });
      }).not.toThrow();
    });
  });

  describe('Alphabet switching', () => {
    it('should allow switching alphabets', () => {
      const cipher = new EmojiCipher('default');
      const message = 'hi';

      const encoded1 = cipher.encode(message);

      cipher.setAlphabet('fun');
      const encoded2 = cipher.encode(message);

      expect(encoded1).not.toBe(encoded2);
    });

    it('should get current alphabet', () => {
      const cipher = new EmojiCipher('default');
      const alphabet = cipher.getAlphabet();

      expect(alphabet.name).toBe('default');
      expect(alphabet.mapping).toBeTruthy();
      expect(alphabet.reverseMapping).toBeTruthy();
    });
  });

  describe('canDecode method', () => {
    it('should return true for valid encoded message', () => {
      const cipher = new EmojiCipher();
      const message = 'test';
      const encoded = cipher.encode(message);

      expect(cipher.canDecode(encoded)).toBe(true);
    });

    it('should return false for invalid message', () => {
      const cipher = new EmojiCipher();
      const invalid = '🚀🛸👽🌌🪐';

      expect(cipher.canDecode(invalid)).toBe(false);
    });
  });

  describe('Convenience functions', () => {
    it('should encode with convenience function', () => {
      const message = 'test';
      const encoded = encode(message);

      expect(encoded).toBeTruthy();
      expect(encoded).not.toBe(message);
    });

    it('should decode with convenience function', () => {
      const message = 'test';
      const encoded = encode(message);
      const decoded = decode(encoded);

      expect(decoded).toBe(message);
    });

    it('should use specified alphabet in convenience function', () => {
      const message = 'hi';
      const encoded = encode(message, { alphabet: 'fun' });
      const decoded = decode(encoded, { alphabet: 'fun' });

      expect(decoded).toBe(message);
    });
  });

  describe('Edge cases', () => {
    it('should handle very long messages', () => {
      const cipher = new EmojiCipher();
      const message = 'a'.repeat(1000);
      const encoded = cipher.encode(message);
      const decoded = cipher.decode(encoded);

      expect(decoded).toBe(message);
    });

    it('should handle all lowercase letters', () => {
      const cipher = new EmojiCipher();
      const message = 'abcdefghijklmnopqrstuvwxyz';
      const encoded = cipher.encode(message);
      const decoded = cipher.decode(encoded);

      expect(decoded).toBe(message);
    });

    it('should handle all uppercase letters', () => {
      const cipher = new EmojiCipher();
      const message = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      const encoded = cipher.encode(message);
      const decoded = cipher.decode(encoded);

      expect(decoded).toBe(message);
    });

    it('should handle all digits', () => {
      const cipher = new EmojiCipher();
      const message = '0123456789';
      const encoded = cipher.encode(message);
      const decoded = cipher.decode(encoded);

      expect(decoded).toBe(message);
    });

    it('should handle newlines and tabs', () => {
      const cipher = new EmojiCipher();
      const message = 'line1\nline2\ttab';
      const encoded = cipher.encode(message);
      const decoded = cipher.decode(encoded);

      expect(decoded).toBe(message);
    });

    it('should handle special characters', () => {
      const cipher = new EmojiCipher();
      const message = '!@#$%^&*()_+-=[]{}|;:,.<>?/\\';
      const encoded = cipher.encode(message);
      const decoded = cipher.decode(encoded);

      expect(decoded).toBe(message);
    });
  });

  describe('Roundtrip tests', () => {
    const testCases = [
      'Hello, World!',
      'The quick brown fox jumps over the lazy dog',
      '1234567890',
      'MixedCASE123!@#',
      'a',
      'ABC',
      '!!!',
      'test\nwith\nnewlines',
      'test\twith\ttabs',
    ];

    testCases.forEach((testCase) => {
      it(`should roundtrip: "${testCase}"`, () => {
        const cipher = new EmojiCipher();
        const encoded = cipher.encode(testCase);
        const decoded = cipher.decode(encoded);

        expect(decoded).toBe(testCase);
      });
    });
  });
});
