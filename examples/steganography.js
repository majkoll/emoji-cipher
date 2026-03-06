/**
 * Steganography usage example for emoji-cipher
 * Demonstrates how to hide messages in emoji sequences
 */

const {
  encodeBinary,
  decodeBinary,
  encodePosition,
  decodePosition,
  encodeAlternating,
  decodeAlternating,
  SteganographyCipher,
} = require('emoji-cipher');

console.log('🕵️  Emoji Cipher - Steganography Examples\n');
console.log('='.repeat(60));

// Example 1: Binary mode - hide message using two emojis to represent bits
console.log('\n📊 Example 1: Binary Mode');
console.log('-'.repeat(60));
const secret1 = 'Hi';
const hidden1 = encodeBinary(secret1, { emojiSet: 'faces' });
console.log(`Secret message:  ${secret1}`);
console.log(`Hidden in:       ${hidden1}`);
console.log(`Revealed:        ${decodeBinary(hidden1, { emojiSet: 'faces' })}`);
console.log(`\nNote: Each emoji represents a binary digit (0 or 1)`);

// Example 2: Different emoji sets
console.log('\n🎭 Example 2: Using Different Emoji Sets');
console.log('-'.repeat(60));
const secret2 = 'OK';
console.log(`Secret message: ${secret2}\n`);

const sets = ['faces', 'hearts', 'hands', 'food'];
sets.forEach(set => {
  const hidden = encodeBinary(secret2, { emojiSet: set });
  const revealed = decodeBinary(hidden, { emojiSet: set });
  console.log(`${set.padEnd(10)}: ${hidden.slice(0, 20)}... (${revealed})`);
});

// Example 3: Position mode - more compact encoding
console.log('\n🎯 Example 3: Position Mode (Compact)');
console.log('-'.repeat(60));
const secret3 = 'secret';
const hidden3 = encodePosition(secret3, { emojiSet: 'hearts' });
console.log(`Secret message:  ${secret3}`);
console.log(`Hidden in:       ${hidden3}`);
console.log(`Revealed:        ${decodePosition(hidden3, { emojiSet: 'hearts' })}`);
console.log(`\nNote: Position mode is more compact than binary mode`);

// Example 4: Alternating mode with reproducible results
console.log('\n🔀 Example 4: Alternating Mode with Seeds');
console.log('-'.repeat(60));
const secret4 = 'test';
const hidden4a = encodeAlternating(secret4, { seed: 42 });
const hidden4b = encodeAlternating(secret4, { seed: 42 });
const hidden4c = encodeAlternating(secret4, { seed: 99 });
console.log(`Secret message:    ${secret4}`);
console.log(`With seed 42:      ${hidden4a}`);
console.log(`With seed 42:      ${hidden4b}`);
console.log(`With seed 99:      ${hidden4c}`);
console.log(`\nSame seed = same output: ${hidden4a === hidden4b}`);
console.log(`Different seed ≠ output:  ${hidden4a !== hidden4c}`);
console.log(`All decode to:     ${decodeAlternating(hidden4a)}`);

// Example 5: Using the SteganographyCipher class
console.log('\n🏗️  Example 5: Using SteganographyCipher Class');
console.log('-'.repeat(60));
const stego = new SteganographyCipher();
const secret5 = 'classified';

console.log(`Secret: ${secret5}\n`);
console.log('Different encoding methods:');

const binaryEncoded = stego.encodeBinary(secret5, { emojiSet: 'faces' });
console.log(`Binary:      ${binaryEncoded.slice(0, 30)}...`);

const positionEncoded = stego.encodePosition(secret5, { emojiSet: 'hands' });
console.log(`Position:    ${positionEncoded}`);

const alternatingEncoded = stego.encodeAlternating(secret5, { seed: 123 });
console.log(`Alternating: ${alternatingEncoded.slice(0, 30)}...`);

// Verify all decode correctly
console.log('\nAll decode correctly:');
console.log(`Binary:      ${stego.decodeBinary(binaryEncoded, { emojiSet: 'faces' })}`);
console.log(`Position:    ${stego.decodePosition(positionEncoded, { emojiSet: 'hands' })}`);
console.log(`Alternating: ${stego.decodeAlternating(alternatingEncoded)}`);

// Example 6: Practical use case - hiding a password
console.log('\n🔐 Example 6: Practical Use Case - Hidden Password');
console.log('-'.repeat(60));
const password = 'P@ssw0rd!';
const hiddenPassword = encodePosition(password, { emojiSet: 'nature' });
console.log(`Original password:  ${password}`);
console.log(`Hidden as emojis:   ${hiddenPassword}`);
console.log(`Retrieved:          ${decodePosition(hiddenPassword, { emojiSet: 'nature' })}`);
console.log(`\n💡 Tip: The emoji sequence looks innocent but contains the password!`);

// Example 7: Comparing message lengths
console.log('\n📏 Example 7: Encoding Efficiency Comparison');
console.log('-'.repeat(60));
const testMsg = 'Hello';
console.log(`Original message: "${testMsg}" (${testMsg.length} characters)\n`);

const binaryLen = encodeBinary(testMsg, { emojiSet: 'faces' });
const positionLen = encodePosition(testMsg, { emojiSet: 'faces' });
const alternatingLen = encodeAlternating(testMsg, { seed: 1 });

console.log(`Binary mode:      ${binaryLen.length} emojis`);
console.log(`Position mode:    ${positionLen.length} emojis`);
console.log(`Alternating mode: ${alternatingLen.length} emojis`);
console.log(`\n📊 Position mode is most efficient for longer messages`);

// Example 8: Security consideration
console.log('\n⚠️  Example 8: Security Considerations');
console.log('-'.repeat(60));
console.log('Important notes:');
console.log('1. This is NOT cryptographically secure');
console.log('2. Anyone with the tool can decode the message');
console.log('3. Use for fun, obfuscation, or education - not security');
console.log('4. The emoji patterns may still look suspicious');
console.log('5. For real security, use proper encryption (AES, RSA, etc.)');

// Example 9: Real-world scenario - social media post
console.log('\n📱 Example 9: Social Media Scenario');
console.log('-'.repeat(60));
const secretMeeting = 'Meet at cafe 3pm';
const postEmojis = encodePosition(secretMeeting, { emojiSet: 'food' });
console.log('Imagine posting this on social media:');
console.log(`\n"Had a great day! ${postEmojis} 😊"\n`);
console.log(`Hidden message: "${decodePosition(postEmojis, { emojiSet: 'food' })}"`);
console.log(`\n💡 The message is hidden in what looks like random food emojis!`);

// Example 10: Quick reference
console.log('\n📚 Example 10: Quick Reference');
console.log('-'.repeat(60));
console.log('When to use each mode:\n');
console.log('🔹 Binary Mode:');
console.log('   - Simplest to understand');
console.log('   - Longest output');
console.log('   - Good for short messages\n');
console.log('🔹 Position Mode:');
console.log('   - Most compact');
console.log('   - Requires 16+ emoji set');
console.log('   - Best for longer messages\n');
console.log('🔹 Alternating Mode:');
console.log('   - More natural looking');
console.log('   - Uses varied emojis');
console.log('   - Reproducible with seeds');

console.log('\n' + '='.repeat(60));
console.log('✅ All steganography examples completed!');
console.log('🎓 You now know how to hide messages in emoji sequences!\n');
