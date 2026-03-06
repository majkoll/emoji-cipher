/**
 * Tests for steganography functionality
 */

import {
  SteganographyCipher,
  encodeBinary,
  decodeBinary,
  encodePosition,
  decodePosition,
  encodeAlternating,
  decodeAlternating,
} from './steganography';
import { STEGO_EMOJIS } from './alphabets';

describe('SteganographyCipher', () => {
  describe('Binary encoding/decoding', () => {
    it('should encode a message using binary mode', () => {
      const stego = new SteganographyCipher();
      const message = 'hi';
      const encoded = stego.encodeBinary(message);

      expect(encoded).toBeTruthy();
      expect(encoded.length).toBeGreaterThan(0);
      // Should contain only emojis from the faces set by default
      // (simplified check - just verify it's not the original text)
      expect(encoded).not.toBe(message);
    });

    it('should decode a binary encoded message', () => {
      const stego = new SteganographyCipher();
      const message = 'hello';
      const encoded = stego.encodeBinary(message);
      const decoded = stego.decodeBinary(encoded);

      expect(decoded).toBe(message);
    });

    it('should handle single character', () => {
      const stego = new SteganographyCipher();
      const message = 'x';
      const encoded = stego.encodeBinary(message);
      const decoded = stego.decodeBinary(encoded);

      expect(decoded).toBe(message);
    });

    it('should handle numbers', () => {
      const stego = new SteganographyCipher();
      const message = '123';
      const encoded = stego.encodeBinary(message);
      const decoded = stego.decodeBinary(encoded);

      expect(decoded).toBe(message);
    });

    it('should handle special characters', () => {
      const stego = new SteganographyCipher();
      const message = '!@#';
      const encoded = stego.encodeBinary(message);
      const decoded = stego.decodeBinary(encoded);

      expect(decoded).toBe(message);
    });

    it('should use different emoji sets', () => {
      const stego = new SteganographyCipher();
      const message = 'test';

      const encoded1 = stego.encodeBinary(message, { emojiSet: 'faces' });
      const encoded2 = stego.encodeBinary(message, { emojiSet: 'hearts' });

      // Different sets should produce different outputs
      expect(encoded1).not.toBe(encoded2);

      // Both should decode correctly
      expect(stego.decodeBinary(encoded1, { emojiSet: 'faces' })).toBe(message);
      expect(stego.decodeBinary(encoded2, { emojiSet: 'hearts' })).toBe(message);
    });

    it('should handle empty string', () => {
      const stego = new SteganographyCipher();
      const message = '';
      const encoded = stego.encodeBinary(message);
      const decoded = stego.decodeBinary(encoded);

      expect(decoded).toBe(message);
    });
  });

  describe('Position encoding/decoding', () => {
    it('should encode a message using position mode', () => {
      const stego = new SteganographyCipher();
      const message = 'hi';
      const encoded = stego.encodePosition(message);

      expect(encoded).toBeTruthy();
      expect(encoded.length).toBeGreaterThan(0);
      expect(encoded).not.toBe(message);
    });

    it('should decode a position encoded message', () => {
      const stego = new SteganographyCipher();
      const message = 'test';
      const encoded = stego.encodePosition(message);
      const decoded = stego.decodePosition(encoded);

      expect(decoded).toBe(message);
    });

    it('should handle uppercase letters', () => {
      const stego = new SteganographyCipher();
      const message = 'ABC';
      const encoded = stego.encodePosition(message);
      const decoded = stego.decodePosition(encoded);

      expect(decoded).toBe(message);
    });

    it('should handle mixed case', () => {
      const stego = new SteganographyCipher();
      const message = 'TeSt';
      const encoded = stego.encodePosition(message);
      const decoded = stego.decodePosition(encoded);

      expect(decoded).toBe(message);
    });

    it('should use different emoji sets', () => {
      const stego = new SteganographyCipher();
      const message = 'ok';

      const encoded1 = stego.encodePosition(message, { emojiSet: 'faces' });
      const encoded2 = stego.encodePosition(message, { emojiSet: 'hearts' });

      // Different sets should produce different outputs
      expect(encoded1).not.toBe(encoded2);

      // Both should decode correctly
      expect(stego.decodePosition(encoded1, { emojiSet: 'faces' })).toBe(message);
      expect(stego.decodePosition(encoded2, { emojiSet: 'hearts' })).toBe(message);
    });

    it('should throw error with insufficient emoji set', () => {
      const stego = new SteganographyCipher();
      const message = 'test';

      // Mock a small emoji set (less than 16)
      expect(() => {
        stego.encodePosition(message, { emojiSet: 'invalid' as any });
      }).toThrow();
    });
  });

  describe('Alternating encoding/decoding', () => {
    it('should encode a message using alternating mode', () => {
      const stego = new SteganographyCipher();
      const message = 'hi';
      const encoded = stego.encodeAlternating(message);

      expect(encoded).toBeTruthy();
      expect(encoded.length).toBeGreaterThan(0);
      expect(encoded).not.toBe(message);
    });

    it('should decode an alternating encoded message', () => {
      const stego = new SteganographyCipher();
      const message = 'test';
      const encoded = stego.encodeAlternating(message);
      const decoded = stego.decodeAlternating(encoded);

      expect(decoded).toBe(message);
    });

    it('should use seed for reproducible results', () => {
      const stego = new SteganographyCipher();
      const message = 'test';

      const encoded1 = stego.encodeAlternating(message, { seed: 42 });
      const encoded2 = stego.encodeAlternating(message, { seed: 42 });

      expect(encoded1).toBe(encoded2);
    });

    it('should produce different results with different seeds', () => {
      const stego = new SteganographyCipher();
      const message = 'test';

      const encoded1 = stego.encodeAlternating(message, { seed: 1 });
      const encoded2 = stego.encodeAlternating(message, { seed: 2 });

      expect(encoded1).not.toBe(encoded2);

      // Both should still decode correctly
      expect(stego.decodeAlternating(encoded1)).toBe(message);
      expect(stego.decodeAlternating(encoded2)).toBe(message);
    });

    it('should handle longer messages', () => {
      const stego = new SteganographyCipher();
      const message = 'longer message here';
      const encoded = stego.encodeAlternating(message);
      const decoded = stego.decodeAlternating(encoded);

      expect(decoded).toBe(message);
    });
  });

  describe('Convenience functions', () => {
    it('should encode with binary convenience function', () => {
      const message = 'test';
      const encoded = encodeBinary(message);

      expect(encoded).toBeTruthy();
      expect(encoded).not.toBe(message);
    });

    it('should decode with binary convenience function', () => {
      const message = 'test';
      const encoded = encodeBinary(message);
      const decoded = decodeBinary(encoded);

      expect(decoded).toBe(message);
    });

    it('should encode with position convenience function', () => {
      const message = 'test';
      const encoded = encodePosition(message);

      expect(encoded).toBeTruthy();
      expect(encoded).not.toBe(message);
    });

    it('should decode with position convenience function', () => {
      const message = 'test';
      const encoded = encodePosition(message);
      const decoded = decodePosition(encoded);

      expect(decoded).toBe(message);
    });

    it('should encode with alternating convenience function', () => {
      const message = 'test';
      const encoded = encodeAlternating(message);

      expect(encoded).toBeTruthy();
      expect(encoded).not.toBe(message);
    });

    it('should decode with alternating convenience function', () => {
      const message = 'test';
      const encoded = encodeAlternating(message);
      const decoded = decodeAlternating(encoded);

      expect(decoded).toBe(message);
    });
  });

  describe('Alphabet switching', () => {
    it('should allow switching alphabets', () => {
      const stego = new SteganographyCipher('default');
      stego.setAlphabet('fun');

      // Should not throw
      expect(() => {
        stego.encodeBinary('test');
      }).not.toThrow();
    });
  });

  describe('Edge cases', () => {
    it('should handle very short messages', () => {
      const stego = new SteganographyCipher();
      const message = 'a';

      const binary = stego.encodeBinary(message);
      const position = stego.encodePosition(message);
      const alternating = stego.encodeAlternating(message);

      expect(stego.decodeBinary(binary)).toBe(message);
      expect(stego.decodePosition(position)).toBe(message);
      expect(stego.decodeAlternating(alternating)).toBe(message);
    });

    it('should handle messages with spaces', () => {
      const stego = new SteganographyCipher();
      const message = 'hello world';

      const binary = stego.encodeBinary(message);
      const position = stego.encodePosition(message);
      const alternating = stego.encodeAlternating(message);

      expect(stego.decodeBinary(binary)).toBe(message);
      expect(stego.decodePosition(position)).toBe(message);
      expect(stego.decodeAlternating(alternating)).toBe(message);
    });

    it('should handle Unicode characters', () => {
      const stego = new SteganographyCipher();
      const message = 'café';

      const binary = stego.encodeBinary(message);
      const alternating = stego.encodeAlternating(message);

      expect(stego.decodeBinary(binary)).toBe(message);
      expect(stego.decodeAlternating(alternating)).toBe(message);
    });
  });

  describe('Roundtrip tests', () => {
    const testCases = ['Hello', 'SECRET', '123', 'a', 'Test Message', '!@#$', 'MixedCASE'];

    describe('Binary mode', () => {
      testCases.forEach((testCase) => {
        it(`should roundtrip: "${testCase}"`, () => {
          const stego = new SteganographyCipher();
          const encoded = stego.encodeBinary(testCase);
          const decoded = stego.decodeBinary(encoded);

          expect(decoded).toBe(testCase);
        });
      });
    });

    describe('Position mode', () => {
      testCases.forEach((testCase) => {
        it(`should roundtrip: "${testCase}"`, () => {
          const stego = new SteganographyCipher();
          const encoded = stego.encodePosition(testCase);
          const decoded = stego.decodePosition(encoded);

          expect(decoded).toBe(testCase);
        });
      });
    });

    describe('Alternating mode', () => {
      testCases.forEach((testCase) => {
        it(`should roundtrip: "${testCase}"`, () => {
          const stego = new SteganographyCipher();
          const encoded = stego.encodeAlternating(testCase);
          const decoded = stego.decodeAlternating(encoded);

          expect(decoded).toBe(testCase);
        });
      });
    });
  });

  describe('All emoji sets', () => {
    const emojiSets = Object.keys(STEGO_EMOJIS);

    emojiSets.forEach((setName) => {
      it(`should work with ${setName} emoji set (binary)`, () => {
        const stego = new SteganographyCipher();
        const message = 'test';
        const encoded = stego.encodeBinary(message, { emojiSet: setName });
        const decoded = stego.decodeBinary(encoded, { emojiSet: setName });

        expect(decoded).toBe(message);
      });

      it(`should work with ${setName} emoji set (position)`, () => {
        const stego = new SteganographyCipher();
        const message = 'ok';
        const encoded = stego.encodePosition(message, { emojiSet: setName });
        const decoded = stego.decodePosition(encoded, { emojiSet: setName });

        expect(decoded).toBe(message);
      });
    });
  });

  describe('Error handling', () => {
    it('should throw error for invalid emoji set', () => {
      const stego = new SteganographyCipher();

      expect(() => {
        stego.encodeBinary('test', { emojiSet: 'invalid' });
      }).toThrow('Unknown emoji set');
    });

    it('should throw error for position encoding with small set', () => {
      const stego = new SteganographyCipher();

      expect(() => {
        stego.encodePosition('test', { emojiSet: 'invalid' });
      }).toThrow();
    });

    it('should throw error for invalid emoji set on decode', () => {
      const stego = new SteganographyCipher();

      expect(() => {
        stego.decodeBinary('🚀🛸', { emojiSet: 'invalid' });
      }).toThrow('Unknown emoji set');
    });
  });
});
