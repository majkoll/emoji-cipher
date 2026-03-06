/**
 * Emoji Cipher - Encrypt and decrypt messages using emoji sequences
 *
 * @packageDocumentation
 */

// Export cipher functionality
export { EmojiCipher, encode, decode } from './cipher';
export type { EncodeOptions, DecodeOptions } from './cipher';

// Export steganography functionality
export {
  SteganographyCipher,
  encodeBinary,
  decodeBinary,
  encodePosition,
  decodePosition,
  encodeAlternating,
  decodeAlternating,
} from './steganography';
export type { StegoEncodeOptions, StegoDecodeOptions } from './steganography';

// Export alphabet functionality
export {
  ALPHABETS,
  STEGO_EMOJIS,
  getAlphabet,
  listAlphabets,
  createAlphabet,
  createCustomAlphabet,
} from './alphabets';
export type { EmojiAlphabet } from './alphabets';

// Re-export for convenience
export { EmojiCipher as default } from './cipher';
