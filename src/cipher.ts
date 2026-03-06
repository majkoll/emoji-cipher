/**
 * Core emoji cipher functionality
 */

import { EmojiAlphabet, getAlphabet } from './alphabets';

export interface EncodeOptions {
  alphabet?: string | EmojiAlphabet;
  preserveUnknown?: boolean;
}

export interface DecodeOptions {
  alphabet?: string | EmojiAlphabet;
  strict?: boolean;
}

export class EmojiCipher {
  private alphabet: EmojiAlphabet;

  constructor(alphabet: string | EmojiAlphabet = 'default') {
    if (typeof alphabet === 'string') {
      this.alphabet = getAlphabet(alphabet);
    } else {
      this.alphabet = alphabet;
    }
  }

  /**
   * Encode a message into emoji
   */
  encode(message: string, options: EncodeOptions = {}): string {
    const alphabet = this.resolveAlphabet(options.alphabet);
    const preserveUnknown = options.preserveUnknown ?? true;

    let result = '';

    for (const char of message) {
      const emoji = alphabet.mapping.get(char);
      if (emoji) {
        result += emoji;
      } else if (preserveUnknown) {
        // If character not in alphabet, keep it as-is
        result += char;
      }
      // If not preserveUnknown and no mapping, skip the character
    }

    return result;
  }

  /**
   * Decode an emoji message back to text
   */
  decode(encoded: string, options: DecodeOptions = {}): string {
    const alphabet = this.resolveAlphabet(options.alphabet);
    const strict = options.strict ?? false;

    let result = '';
    let i = 0;

    while (i < encoded.length) {
      // Try to match emoji (which can be multiple code units)
      let matched = false;

      // Try matching up to 7 code units (some emojis with modifiers can be long)
      for (let len = 7; len >= 1; len--) {
        const slice = encoded.slice(i, i + len);
        const char = alphabet.reverseMapping.get(slice);

        if (char !== undefined) {
          result += char;
          i += len;
          matched = true;
          break;
        }
      }

      if (!matched) {
        if (strict) {
          throw new Error(`Unknown emoji at position ${i}: ${encoded.slice(i, i + 2)}`);
        }
        // In non-strict mode, include unknown characters
        result += encoded[i];
        i++;
      }
    }

    return result;
  }

  /**
   * Check if a message can be decoded
   */
  canDecode(encoded: string, options: DecodeOptions = {}): boolean {
    try {
      this.decode(encoded, { ...options, strict: true });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get the current alphabet
   */
  getAlphabet(): EmojiAlphabet {
    return this.alphabet;
  }

  /**
   * Set a new alphabet
   */
  setAlphabet(alphabet: string | EmojiAlphabet): void {
    if (typeof alphabet === 'string') {
      this.alphabet = getAlphabet(alphabet);
    } else {
      this.alphabet = alphabet;
    }
  }

  /**
   * Resolve alphabet from options or use default
   */
  private resolveAlphabet(alphabet?: string | EmojiAlphabet): EmojiAlphabet {
    if (!alphabet) {
      return this.alphabet;
    }
    if (typeof alphabet === 'string') {
      return getAlphabet(alphabet);
    }
    return alphabet;
  }
}

/**
 * Convenience functions for quick encoding/decoding
 */

export function encode(message: string, options: EncodeOptions = {}): string {
  const cipher = new EmojiCipher(options.alphabet);
  return cipher.encode(message, options);
}

export function decode(encoded: string, options: DecodeOptions = {}): string {
  const cipher = new EmojiCipher(options.alphabet);
  return cipher.decode(encoded, options);
}
