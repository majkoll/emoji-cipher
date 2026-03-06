/**
 * Basic usage example for emoji-cipher
 */

const { encode, decode, EmojiCipher } = require('emoji-cipher');

console.log('🔐 Emoji Cipher - Basic Examples\n');
console.log('='.repeat(50));

// Example 1: Simple encoding and decoding
console.log('\n📝 Example 1: Simple Message');
console.log('-'.repeat(50));
const message1 = 'Hello World!';
const encoded1 = encode(message1);
console.log(`Original:  ${message1}`);
console.log(`Encoded:   ${encoded1}`);
console.log(`Decoded:   ${decode(encoded1)}`);

// Example 2: Using different alphabets
console.log('\n🎨 Example 2: Different Alphabets');
console.log('-'.repeat(50));
const message2 = 'secret';
console.log(`Original:  ${message2}`);
console.log(`Default:   ${encode(message2, { alphabet: 'default' })}`);
console.log(`Fun:       ${encode(message2, { alphabet: 'fun' })}`);
console.log(`Animal:    ${encode(message2, { alphabet: 'animal' })}`);

// Example 3: Using the cipher class
console.log('\n🏗️  Example 3: Using EmojiCipher Class');
console.log('-'.repeat(50));
const cipher = new EmojiCipher('fun');
const message3 = 'JavaScript is awesome!';
const encoded3 = cipher.encode(message3);
console.log(`Original:  ${message3}`);
console.log(`Encoded:   ${encoded3}`);
console.log(`Decoded:   ${cipher.decode(encoded3)}`);

// Example 4: Switching alphabets
console.log('\n🔄 Example 4: Switching Alphabets');
console.log('-'.repeat(50));
const cipher2 = new EmojiCipher('default');
const message4 = 'test';
console.log(`Message: ${message4}`);
console.log(`With default: ${cipher2.encode(message4)}`);
cipher2.setAlphabet('animal');
console.log(`With animal:  ${cipher2.encode(message4)}`);

// Example 5: Handling special characters
console.log('\n✨ Example 5: Special Characters');
console.log('-'.repeat(50));
const message5 = 'Hello, World! 123 #hashtag @mention';
const encoded5 = encode(message5);
console.log(`Original:  ${message5}`);
console.log(`Encoded:   ${encoded5}`);
console.log(`Decoded:   ${decode(encoded5)}`);

// Example 6: Check if message can be decoded
console.log('\n🔍 Example 6: Validation');
console.log('-'.repeat(50));
const cipher3 = new EmojiCipher();
const validEncoded = cipher3.encode('valid');
const invalidEmoji = '🚀🛸👽🌌';
console.log(`Valid encoded can decode: ${cipher3.canDecode(validEncoded)}`);
console.log(`Random emojis can decode: ${cipher3.canDecode(invalidEmoji)}`);

console.log('\n' + '='.repeat(50));
console.log('✅ All examples completed!\n');
