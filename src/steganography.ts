/**
 * Steganography module - hide messages in seemingly normal emoji text
 */

import { EmojiAlphabet, STEGO_EMOJIS } from './alphabets';

export interface StegoEncodeOptions {
  alphabet?: string | EmojiAlphabet;
  emojiSet?: string; // 'faces', 'hearts', 'hands', 'activities', 'food', 'nature'
  coverText?: string[]; // Optional cover emojis to blend the message
  seed?: number; // Random seed for reproducible cover text
}

export interface StegoDecodeOptions {
  alphabet?: string | EmojiAlphabet;
  emojiSet?: string;
}

/**
 * Hide a message using binary encoding with emoji pairs
 * Each character is converted to binary, then each bit is represented by emoji selection
 */
export class SteganographyCipher {
  constructor(_alphabet: string | EmojiAlphabet = 'default') {
    // Alphabet parameter available for future extensions
  }

  /**
   * Encode a message using steganography
   * Uses binary encoding where emoji selection represents bits
   */
  encodeBinary(message: string, options: StegoEncodeOptions = {}): string {
    const emojiSet = this.getEmojiSet(options.emojiSet);

    if (emojiSet.length < 2) {
      throw new Error('Emoji set must contain at least 2 emojis');
    }

    // Convert message to binary
    const binary = this.messageToBinary(message);

    // Encode each bit as an emoji
    let result = '';
    for (const bit of binary) {
      if (bit === '0') {
        result += emojiSet[0];
      } else {
        result += emojiSet[1];
      }
    }

    // Add cover text if provided
    if (options.coverText && options.coverText.length > 0) {
      result = this.blendWithCoverText(result, options.coverText, options.seed);
    }

    return result;
  }

  /**
   * Decode a steganographic message
   */
  decodeBinary(encoded: string, options: StegoDecodeOptions = {}): string {
    const emojiSet = this.getEmojiSet(options.emojiSet);

    if (emojiSet.length < 2) {
      throw new Error('Emoji set must contain at least 2 emojis');
    }

    // Extract binary from emoji sequence
    let binary = '';
    let i = 0;

    while (i < encoded.length) {
      let matched = false;

      // Try to match emojis from the set
      for (let len = 7; len >= 1; len--) {
        const slice = encoded.slice(i, i + len);

        if (slice === emojiSet[0]) {
          binary += '0';
          i += len;
          matched = true;
          break;
        } else if (slice === emojiSet[1]) {
          binary += '1';
          i += len;
          matched = true;
          break;
        }
      }

      if (!matched) {
        // Skip unknown emojis (might be cover text)
        i++;
      }
    }

    // Convert binary back to message
    return this.binaryToMessage(binary);
  }

  /**
   * Encode using position-based steganography
   * Message is hidden in the positions/indices of emojis from a set
   */
  encodePosition(message: string, options: StegoEncodeOptions = {}): string {
    const emojiSet = this.getEmojiSet(options.emojiSet);

    if (emojiSet.length < 16) {
      throw new Error('Emoji set must contain at least 16 emojis for position encoding');
    }

    let result = '';

    for (const char of message) {
      const code = char.charCodeAt(0);

      // Encode each byte as two emojis (4 bits each)
      const high = (code >> 4) & 0x0f;
      const low = code & 0x0f;

      result += emojiSet[high] + emojiSet[low];
    }

    // Add cover text if provided
    if (options.coverText && options.coverText.length > 0) {
      result = this.blendWithCoverText(result, options.coverText, options.seed);
    }

    return result;
  }

  /**
   * Decode position-based steganography
   */
  decodePosition(encoded: string, options: StegoDecodeOptions = {}): string {
    const emojiSet = this.getEmojiSet(options.emojiSet);

    if (emojiSet.length < 16) {
      throw new Error('Emoji set must contain at least 16 emojis for position encoding');
    }

    let result = '';
    const positions: number[] = [];

    // Extract positions of emojis from our set
    let i = 0;
    while (i < encoded.length) {
      let matched = false;

      for (let len = 7; len >= 1; len--) {
        const slice = encoded.slice(i, i + len);
        const position = emojiSet.indexOf(slice);

        if (position !== -1) {
          positions.push(position);
          i += len;
          matched = true;
          break;
        }
      }

      if (!matched) {
        i++;
      }
    }

    // Decode pairs of positions back to characters
    for (let i = 0; i < positions.length - 1; i += 2) {
      const high = positions[i];
      const low = positions[i + 1];
      const charCode = (high << 4) | low;
      result += String.fromCharCode(charCode);
    }

    return result;
  }

  /**
   * Simple alternating pattern steganography
   * Uses alternating emoji sets to encode 0s and 1s
   */
  encodeAlternating(message: string, options: StegoEncodeOptions = {}): string {
    const emojiSets = [STEGO_EMOJIS.faces, STEGO_EMOJIS.hearts];

    const binary = this.messageToBinary(message);
    const seed = options.seed || 0;
    let result = '';

    for (let i = 0; i < binary.length; i++) {
      const bit = binary[i];
      const setIndex = bit === '0' ? 0 : 1;
      const emojiIndex = this.pseudoRandom(seed + i) % emojiSets[setIndex].length;
      result += emojiSets[setIndex][emojiIndex];
    }

    return result;
  }

  /**
   * Decode alternating pattern steganography
   */
  decodeAlternating(encoded: string, _options: StegoDecodeOptions = {}): string {
    const faceSet = new Set(STEGO_EMOJIS.faces);
    const heartSet = new Set(STEGO_EMOJIS.hearts);

    let binary = '';
    let i = 0;

    while (i < encoded.length) {
      let matched = false;

      for (let len = 7; len >= 1; len--) {
        const slice = encoded.slice(i, i + len);

        if (faceSet.has(slice)) {
          binary += '0';
          i += len;
          matched = true;
          break;
        } else if (heartSet.has(slice)) {
          binary += '1';
          i += len;
          matched = true;
          break;
        }
      }

      if (!matched) {
        i++;
      }
    }

    return this.binaryToMessage(binary);
  }

  /**
   * Convert message to binary string
   */
  private messageToBinary(message: string): string {
    let binary = '';
    for (const char of message) {
      const code = char.charCodeAt(0);
      binary += code.toString(2).padStart(16, '0'); // Use 16 bits for Unicode support
    }
    return binary;
  }

  /**
   * Convert binary string back to message
   */
  private binaryToMessage(binary: string): string {
    let result = '';

    // Process in 16-bit chunks
    for (let i = 0; i < binary.length; i += 16) {
      const chunk = binary.slice(i, i + 16);
      if (chunk.length === 16) {
        const code = parseInt(chunk, 2);
        if (code > 0) {
          // Skip null characters
          result += String.fromCharCode(code);
        }
      }
    }

    return result;
  }

  /**
   * Get emoji set by name
   */
  private getEmojiSet(setName?: string): string[] {
    const name = setName || 'faces';
    const set = STEGO_EMOJIS[name as keyof typeof STEGO_EMOJIS];

    if (!set) {
      throw new Error(
        `Unknown emoji set: ${name}. Available: ${Object.keys(STEGO_EMOJIS).join(', ')}`
      );
    }

    return set;
  }

  /**
   * Blend encoded message with cover text for camouflage
   */
  private blendWithCoverText(message: string, coverText: string[], seed?: number): string {
    const rng = seed !== undefined ? this.pseudoRandom.bind(this, seed) : Math.random;
    let result = '';
    let coverIndex = 0;

    for (let i = 0; i < message.length; i++) {
      result += message[i];

      // Randomly insert cover emojis
      if (rng() > 0.5 && coverIndex < coverText.length) {
        result += coverText[coverIndex++];
      }
    }

    // Add remaining cover text
    while (coverIndex < coverText.length) {
      result += coverText[coverIndex++];
    }

    return result;
  }

  /**
   * Simple pseudo-random number generator for reproducible results
   */
  private pseudoRandom(seed: number): number {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  }

  /**
   * Set a new alphabet
   */
  setAlphabet(_alphabet: string | EmojiAlphabet): void {
    // Alphabet parameter available for future extensions
  }
}

/**
 * Convenience functions
 */

export function encodeBinary(message: string, options: StegoEncodeOptions = {}): string {
  const stego = new SteganographyCipher(options.alphabet);
  return stego.encodeBinary(message, options);
}

export function decodeBinary(encoded: string, options: StegoDecodeOptions = {}): string {
  const stego = new SteganographyCipher(options.alphabet);
  return stego.decodeBinary(encoded, options);
}

export function encodePosition(message: string, options: StegoEncodeOptions = {}): string {
  const stego = new SteganographyCipher(options.alphabet);
  return stego.encodePosition(message, options);
}

export function decodePosition(encoded: string, options: StegoDecodeOptions = {}): string {
  const stego = new SteganographyCipher(options.alphabet);
  return stego.decodePosition(encoded, options);
}

export function encodeAlternating(message: string, options: StegoEncodeOptions = {}): string {
  const stego = new SteganographyCipher(options.alphabet);
  return stego.encodeAlternating(message, options);
}

export function decodeAlternating(encoded: string, options: StegoDecodeOptions = {}): string {
  const stego = new SteganographyCipher(options.alphabet);
  return stego.decodeAlternating(encoded, options);
}
