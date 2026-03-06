# 🔐 Emoji Cipher

Encrypt and decrypt messages using emoji sequences! This library allows you to encode text into emojis, making your messages look like random emoji strings. Perfect for fun, secret messages, or adding a playful twist to your communications.

[![npm version](https://badge.fury.io/js/emoji-cipher.svg)](https://www.npmjs.com/package/emoji-cipher)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## ✨ Features

- 🔄 **Reversible encoding/decoding** - Encode text to emojis and decode back to original text
- 🎨 **Multiple emoji alphabets** - Choose from different emoji sets (default, fun, animal)
- 🎭 **Custom alphabets** - Create your own emoji mappings
- 🕵️ **Steganography modes** - Hide messages in seemingly normal emoji sequences
- 🖥️ **CLI & Library** - Use as a command-line tool or in your JavaScript/TypeScript projects
- 📦 **Zero dependencies** (runtime) - Lightweight and fast
- 🔒 **TypeScript support** - Full type definitions included

## 📦 Installation

```bash
npm install emoji-cipher
```

or with yarn:

```bash
yarn add emoji-cipher
```

or with pnpm:

```bash
pnpm add emoji-cipher
```

## 🚀 Quick Start

### As a Library

```typescript
import { encode, decode } from 'emoji-cipher';

// Basic encoding
const encoded = encode('Hello World!');
console.log(encoded); // 🏠🦅🦁🦁🐙➖🌊🐙🌈🦁🐶❗

// Decoding
const decoded = decode(encoded);
console.log(decoded); // Hello World!
```

### As a CLI

```bash
# Encode a message
emoji-cipher encode "Hello World!"

# Decode a message
emoji-cipher decode "🏠🦅🦁🦁🐙➖🌊🐙🌈🦁🐶❗"

# Use different alphabets
emoji-cipher encode "secret" --alphabet fun
emoji-cipher encode "meow" --alphabet animal

# Interactive mode
emoji-cipher interactive
```

## 📖 Usage

### Basic Encoding/Decoding

```typescript
import { EmojiCipher } from 'emoji-cipher';

const cipher = new EmojiCipher();

// Encode
const message = 'Secret message';
const encoded = cipher.encode(message);
console.log(encoded); // ⭐🦅🐱🌈🦅🌳➖🌙🦅⭐⭐🍎🌉🦅

// Decode
const decoded = cipher.decode(encoded);
console.log(decoded); // Secret message
```

### Using Different Alphabets

```typescript
import { encode, decode } from 'emoji-cipher';

// Default alphabet
const msg1 = encode('hello', { alphabet: 'default' });
console.log(msg1); // 🏠🦅🦁🦁🐙

// Fun alphabet (playful emojis)
const msg2 = encode('hello', { alphabet: 'fun' });
console.log(msg2); // 🎭🎁🎸🎸🎼

// Animal alphabet
const msg3 = encode('hello', { alphabet: 'animal' });
console.log(msg3); // 🐹🐘🦙🦙🦉
```

### Custom Alphabets

```typescript
import { createCustomAlphabet, EmojiCipher } from 'emoji-cipher';

// Create your own emoji mapping
const myAlphabet = createCustomAlphabet({
  'a': '🌟',
  'b': '🌙',
  'c': '☀️',
  // ... add more mappings
});

const cipher = new EmojiCipher(myAlphabet);
const encoded = cipher.encode('abc');
console.log(encoded); // 🌟🌙☀️
```

### Steganography - Hiding Messages

The steganography modes hide your message within emoji sequences that look natural, making it harder to detect that a secret message exists.

#### Binary Mode

Uses pairs of emojis to encode each bit of your message:

```typescript
import { encodeBinary, decodeBinary } from 'emoji-cipher';

const message = 'Hi';
const hidden = encodeBinary(message, { emojiSet: 'faces' });
console.log(hidden); // 😀😁😀😀😀😀😀😀😁😀😀😁😁😀😀😀😀😀😀😀😀😀😀😀😁😀😀😁😁😀😀😁

const revealed = decodeBinary(hidden, { emojiSet: 'faces' });
console.log(revealed); // Hi
```

#### Position Mode

Uses emoji positions in a set to encode characters:

```typescript
import { encodePosition, decodePosition } from 'emoji-cipher';

const message = 'OK';
const hidden = encodePosition(message, { emojiSet: 'hearts' });
console.log(hidden); // 💜💞🖤💚

const revealed = decodePosition(hidden, { emojiSet: 'hearts' });
console.log(revealed); // OK
```

#### Alternating Mode

Uses alternating emoji sets to encode binary data:

```typescript
import { encodeAlternating, decodeAlternating } from 'emoji-cipher';

const message = 'secret';
const hidden = encodeAlternating(message, { seed: 42 });
console.log(hidden); // Random-looking emoji sequence

const revealed = decodeAlternating(hidden);
console.log(revealed); // secret
```

### Available Emoji Sets for Steganography

- `faces` - Face emojis (😀, 😃, 😄, etc.)
- `hearts` - Heart emojis (❤️, 🧡, 💛, etc.)
- `hands` - Hand gesture emojis (👍, 👎, 👌, etc.)
- `activities` - Activity emojis (⚽, 🏀, 🏈, etc.)
- `food` - Food emojis (🍎, 🍌, 🍉, etc.)
- `nature` - Nature emojis (🌸, 🌺, 🌻, etc.)

## 🖥️ CLI Usage

### Commands

```bash
# Encode a message
emoji-cipher encode <message> [options]

# Decode a message
emoji-cipher decode <message> [options]

# Steganography encode
emoji-cipher stego-encode <message> [options]

# Steganography decode
emoji-cipher stego-decode <message> [options]

# List available alphabets
emoji-cipher alphabets

# List available emoji sets
emoji-cipher emoji-sets

# Interactive mode
emoji-cipher interactive

# Show examples
emoji-cipher demo
```

### Options

```bash
# Encoding options
-a, --alphabet <name>    Alphabet to use (default, fun, animal)
-o, --output <file>      Output to file
--no-preserve            Don't preserve unknown characters

# Decoding options
-a, --alphabet <name>    Alphabet to use
-i, --input <file>       Read from file
-o, --output <file>      Output to file
--strict                 Fail on unknown emojis

# Steganography options
-m, --mode <mode>        Mode (binary, position, alternating)
-s, --set <name>         Emoji set to use
--seed <number>          Random seed for reproducibility
```

### CLI Examples

```bash
# Basic encoding
emoji-cipher encode "Hello World!"

# Encode with different alphabet
emoji-cipher encode "secret" --alphabet animal

# Save to file
emoji-cipher encode "confidential" --output secret.txt

# Decode from file
emoji-cipher decode "" --input secret.txt

# Hide message with steganography
emoji-cipher stego-encode "secret" --mode binary --set faces

# Interactive mode for experimentation
emoji-cipher interactive
```

## 🎯 Use Cases

- **Fun messaging** - Send playful emoji-encoded messages to friends
- **Secret communication** - Hide messages in plain sight using steganography
- **Obfuscation** - Make text less readable for casual observers
- **Educational** - Learn about encoding, cryptography, and steganography
- **Creative projects** - Add an emoji twist to your applications
- **Social media** - Create unique emoji-based content

## 🔧 API Reference

### EmojiCipher

Main cipher class for encoding and decoding.

```typescript
class EmojiCipher {
  constructor(alphabet?: string | EmojiAlphabet);
  encode(message: string, options?: EncodeOptions): string;
  decode(encoded: string, options?: DecodeOptions): string;
  canDecode(encoded: string, options?: DecodeOptions): boolean;
  getAlphabet(): EmojiAlphabet;
  setAlphabet(alphabet: string | EmojiAlphabet): void;
}
```

### SteganographyCipher

Steganography cipher for hiding messages.

```typescript
class SteganographyCipher {
  constructor(alphabet?: string | EmojiAlphabet);
  encodeBinary(message: string, options?: StegoEncodeOptions): string;
  decodeBinary(encoded: string, options?: StegoDecodeOptions): string;
  encodePosition(message: string, options?: StegoEncodeOptions): string;
  decodePosition(encoded: string, options?: StegoDecodeOptions): string;
  encodeAlternating(message: string, options?: StegoEncodeOptions): string;
  decodeAlternating(encoded: string, options?: StegoDecodeOptions): string;
}
```

### Convenience Functions

```typescript
// Basic cipher
function encode(message: string, options?: EncodeOptions): string;
function decode(encoded: string, options?: DecodeOptions): string;

// Steganography
function encodeBinary(message: string, options?: StegoEncodeOptions): string;
function decodeBinary(encoded: string, options?: StegoDecodeOptions): string;
function encodePosition(message: string, options?: StegoEncodeOptions): string;
function decodePosition(encoded: string, options?: StegoDecodeOptions): string;
function encodeAlternating(message: string, options?: StegoEncodeOptions): string;
function decodeAlternating(encoded: string, options?: StegoDecodeOptions): string;
```

### Alphabet Functions

```typescript
function getAlphabet(name: string): EmojiAlphabet;
function listAlphabets(): string[];
function createAlphabet(name: string, mapping: Record<string, string>): EmojiAlphabet;
function createCustomAlphabet(mapping: Record<string, string>): EmojiAlphabet;
```

## 🧪 Examples

### Example 1: Simple Message

```typescript
import { encode, decode } from 'emoji-cipher';

const message = 'Meet me at noon';
const encoded = encode(message);
console.log(`Original: ${message}`);
console.log(`Encoded: ${encoded}`);
console.log(`Decoded: ${decode(encoded)}`);
```

### Example 2: Using in a Chat Application

```typescript
import { EmojiCipher } from 'emoji-cipher';

class SecureChat {
  private cipher: EmojiCipher;

  constructor() {
    this.cipher = new EmojiCipher('fun');
  }

  sendMessage(text: string): string {
    return this.cipher.encode(text);
  }

  receiveMessage(encoded: string): string {
    return this.cipher.decode(encoded);
  }
}

const chat = new SecureChat();
const sent = chat.sendMessage('Hello!');
const received = chat.receiveMessage(sent);
```

### Example 3: Steganography with Cover Text

```typescript
import { SteganographyCipher } from 'emoji-cipher';

const stego = new SteganographyCipher();
const secret = 'classified';

// Hide message
const hidden = stego.encodeBinary(secret, {
  emojiSet: 'faces',
  coverText: ['😊', '👋', '🎉'], // Add normal-looking emojis
});

console.log(hidden); // Looks like a normal emoji message!

// Extract message
const revealed = stego.decodeBinary(hidden, { emojiSet: 'faces' });
console.log(revealed); // classified
```

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm test -- --coverage
```

## 🏗️ Building

```bash
# Build the project
npm run build

# Development mode (watch)
npm run dev
```

## 📝 License

MIT © [Your Name]

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🐛 Bug Reports

If you find a bug, please open an issue with:
- A clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Your environment (Node version, OS, etc.)

## 💡 Feature Requests

Have an idea for a new feature? Open an issue with the `enhancement` label!

## 📚 Resources

- [Steganography on Wikipedia](https://en.wikipedia.org/wiki/Steganography)
- [Emoji Reference](https://unicode.org/emoji/charts/full-emoji-list.html)
- [Cryptography Basics](https://en.wikipedia.org/wiki/Cryptography)

## ⚠️ Security Note

This library is designed for fun and educational purposes. The encoding is NOT cryptographically secure and should NOT be used for actual security purposes. The emoji encoding is easily reversible and provides no real protection against determined adversaries.

## 🌟 Star History

If you find this project useful, please consider giving it a star on GitHub!

---

Made with ❤️ and lots of emojis 🎉
