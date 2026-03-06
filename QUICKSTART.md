# 🚀 Quick Start Guide

Get started with Emoji Cipher in less than 5 minutes!

## Installation

```bash
npm install emoji-cipher
```

## Basic Usage

### 1. Simple Encoding & Decoding

```javascript
const { encode, decode } = require('emoji-cipher');

// Encode a message
const secret = encode('Hello World');
console.log(secret); // 🏨🦅🦁🦁🐙⬜〰️🐙🌈🦁🐶❗

// Decode it back
const message = decode(secret);
console.log(message); // Hello World
```

### 2. Use Different Emoji Styles

```javascript
const { encode } = require('emoji-cipher');

// Default alphabet
console.log(encode('Hi', { alphabet: 'default' })); // 🏠🍦

// Fun alphabet
console.log(encode('Hi', { alphabet: 'fun' })); // 🎭🎃

// Animal alphabet
console.log(encode('Hi', { alphabet: 'animal' })); // 🐹🦔
```

### 3. Hide Messages (Steganography)

```javascript
const { encodeBinary, decodeBinary } = require('emoji-cipher');

// Hide a secret message
const hidden = encodeBinary('secret', { emojiSet: 'faces' });
console.log(hidden); // 😀😁😀😀😀😀😀😀...

// Extract it later
const revealed = decodeBinary(hidden, { emojiSet: 'faces' });
console.log(revealed); // secret
```

## CLI Usage

### Encode & Decode

```bash
# Encode a message
emoji-cipher encode "your secret message"

# Decode it back
emoji-cipher decode "🏠🦅🦁🦁🐙"

# Use different alphabet
emoji-cipher encode "meow" --alphabet animal
```

### Hide Messages

```bash
# Hide using binary mode
emoji-cipher stego-encode "classified" --mode binary --set faces

# Hide using position mode (more compact)
emoji-cipher stego-encode "top secret" --mode position --set hearts

# Extract hidden message
emoji-cipher stego-decode "😀😃😄..." --mode binary --set faces
```

### Interactive Mode

```bash
emoji-cipher interactive
```

Then try:
```
🔐 > encode Hello
🏠🦅🦁🦁🐙
🔐 > decode 🏠🦅🦁🦁🐙
Hello
🔐 > alphabet fun
✅ Switched to fun alphabet
🔐 > exit
```

### See Examples

```bash
emoji-cipher demo
```

## Common Use Cases

### 1. Secret Notes

```javascript
const { EmojiCipher } = require('emoji-cipher');

const cipher = new EmojiCipher('animal');
const note = cipher.encode('Meet at cafe 3pm');
// Send: 🐒🐘🐘🐅🦋🐜🐅🦋🐈🐜🐸🐘🦋🧬🐧🐁
```

### 2. Social Media Posts

```javascript
const { encodePosition, decodePosition } = require('emoji-cipher');

// Post: "Great day! 🍎🍌🍉🍇🍓🫐 😊"
// Hidden message in the fruits:
const hidden = encodePosition('PARTY', { emojiSet: 'food' });
const revealed = decodePosition(hidden, { emojiSet: 'food' }); // PARTY
```

### 3. Fun Games

```javascript
const { encode, decode } = require('emoji-cipher');

// Create emoji puzzles
const puzzle = encode('JavaScript');
console.log('Decode this:', puzzle);
// Players try to decode: 🗾🍎🌊🍎⭐🐱🌈🍦🍕🌳
```

## TypeScript Support

```typescript
import { EmojiCipher, EncodeOptions } from 'emoji-cipher';

const cipher = new EmojiCipher('default');

const options: EncodeOptions = {
  alphabet: 'fun',
  preserveUnknown: true,
};

const encoded: string = cipher.encode('Hello', options);
```

## Available Alphabets

- `default` - Standard emoji mapping
- `fun` - Playful emojis (🎨, 🎈, 🎂, etc.)
- `animal` - Animal emojis (🐜, 🐝, 🐈, etc.)

## Available Emoji Sets (Steganography)

- `faces` - Face emojis (😀, 😃, 😄, etc.)
- `hearts` - Heart emojis (❤️, 🧡, 💛, etc.)
- `hands` - Hand gestures (👍, 👎, 👌, etc.)
- `activities` - Sports/activities (⚽, 🏀, 🏈, etc.)
- `food` - Food emojis (🍎, 🍌, 🍉, etc.)
- `nature` - Nature emojis (🌸, 🌺, 🌻, etc.)

## Tips & Tricks

### Save to File

```bash
emoji-cipher encode "secret" --output secret.txt
emoji-cipher decode --input secret.txt
```

### Custom Mapping

```javascript
const { createCustomAlphabet, EmojiCipher } = require('emoji-cipher');

const myAlphabet = createCustomAlphabet({
  'a': '🔥',
  'b': '💧',
  'c': '⚡',
  // ... add more
});

const cipher = new EmojiCipher(myAlphabet);
```

### Reproducible Steganography

```javascript
const { encodeAlternating } = require('emoji-cipher');

// Same seed = same output
const msg1 = encodeAlternating('test', { seed: 42 });
const msg2 = encodeAlternating('test', { seed: 42 });
console.log(msg1 === msg2); // true
```

## ⚠️ Important Notes

- **Not for real security!** This is for fun, education, and obfuscation only
- Anyone with this tool can decode your messages
- For actual security, use proper encryption (AES, RSA, etc.)

## Next Steps

- Read the [full documentation](README.md)
- Check out [examples](examples/)
- Explore [steganography examples](examples/steganography.js)
- Learn about [TypeScript usage](examples/typescript-usage.ts)

## Need Help?

```bash
# Show help
emoji-cipher --help

# Show command help
emoji-cipher encode --help
emoji-cipher stego-encode --help

# See examples
emoji-cipher demo
```

## Ready to Code?

```javascript
const { encode, decode } = require('emoji-cipher');

// Your turn! Encode something fun:
const myMessage = encode('I love coding!');
console.log('My emoji message:', myMessage);
console.log('Decoded:', decode(myMessage));
```

Happy encoding! 🎉🔐
