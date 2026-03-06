/**
 * TypeScript usage example for emoji-cipher
 * Demonstrates type-safe usage with TypeScript
 */

import {
  EmojiCipher,
  SteganographyCipher,
  encode,
  decode,
  encodeBinary,
  decodeBinary,
  encodePosition,
  decodePosition,
  listAlphabets,
  createCustomAlphabet,
  EmojiAlphabet,
  EncodeOptions,
  DecodeOptions,
  StegoEncodeOptions,
} from '../src/index';

// ============================================================================
// Example 1: Basic Type-Safe Usage
// ============================================================================
console.log('🔐 TypeScript Examples - Type-Safe Emoji Cipher\n');
console.log('='.repeat(60));

function example1TypeSafety(): void {
  console.log('\n📝 Example 1: Type-Safe Basic Usage');
  console.log('-'.repeat(60));

  const message: string = 'Hello TypeScript!';
  const encoded: string = encode(message);
  const decoded: string = decode(encoded);

  console.log(`Original: ${message}`);
  console.log(`Encoded:  ${encoded}`);
  console.log(`Decoded:  ${decoded}`);
}

// ============================================================================
// Example 2: Using Options with Type Safety
// ============================================================================
function example2WithOptions(): void {
  console.log('\n⚙️  Example 2: Type-Safe Options');
  console.log('-'.repeat(60));

  const encodeOpts: EncodeOptions = {
    alphabet: 'fun',
    preserveUnknown: true,
  };

  const decodeOpts: DecodeOptions = {
    alphabet: 'fun',
    strict: false,
  };

  const message = 'TypeScript rocks! 🚀';
  const encoded = encode(message, encodeOpts);
  const decoded = decode(encoded, decodeOpts);

  console.log(`Message: ${message}`);
  console.log(`Encoded: ${encoded}`);
  console.log(`Decoded: ${decoded}`);
}

// ============================================================================
// Example 3: Class-Based Approach with Generics
// ============================================================================
class SecureMessageHandler {
  private cipher: EmojiCipher;
  private messages: Map<string, string>;

  constructor(alphabet: string = 'default') {
    this.cipher = new EmojiCipher(alphabet);
    this.messages = new Map();
  }

  public encodeAndStore(id: string, message: string): string {
    const encoded = this.cipher.encode(message);
    this.messages.set(id, encoded);
    return encoded;
  }

  public retrieveAndDecode(id: string): string | null {
    const encoded = this.messages.get(id);
    if (!encoded) {
      return null;
    }
    return this.cipher.decode(encoded);
  }

  public listMessageIds(): string[] {
    return Array.from(this.messages.keys());
  }

  public clearAll(): void {
    this.messages.clear();
  }
}

function example3ClassBased(): void {
  console.log('\n🏗️  Example 3: Class-Based Message Handler');
  console.log('-'.repeat(60));

  const handler = new SecureMessageHandler('animal');

  handler.encodeAndStore('msg1', 'Secret message 1');
  handler.encodeAndStore('msg2', 'Secret message 2');
  handler.encodeAndStore('msg3', 'Secret message 3');

  console.log(`Stored messages: ${handler.listMessageIds().join(', ')}`);
  console.log(`Retrieved msg1: ${handler.retrieveAndDecode('msg1')}`);
  console.log(`Retrieved msg2: ${handler.retrieveAndDecode('msg2')}`);
  console.log(`Non-existent: ${handler.retrieveAndDecode('msg99')}`);
}

// ============================================================================
// Example 4: Custom Alphabet with Type Safety
// ============================================================================
function example4CustomAlphabet(): void {
  console.log('\n🎨 Example 4: Custom Alphabet Creation');
  console.log('-'.repeat(60));

  // Define custom mapping with type safety
  const myMapping: Record<string, string> = {
    'a': '🌟',
    'b': '🌙',
    'c': '☀️',
    'd': '⭐',
    'e': '✨',
    'h': '💫',
    'i': '🌠',
    'l': '⚡',
    'o': '🔥',
    'r': '💥',
    't': '🌈',
    ' ': '☁️',
  };

  const customAlphabet: EmojiAlphabet = createCustomAlphabet(myMapping);
  const cipher = new EmojiCipher(customAlphabet);

  const message = 'hello there';
  const encoded = cipher.encode(message);
  const decoded = cipher.decode(encoded);

  console.log(`Custom alphabet name: ${customAlphabet.name}`);
  console.log(`Message: ${message}`);
  console.log(`Encoded: ${encoded}`);
  console.log(`Decoded: ${decoded}`);
}

// ============================================================================
// Example 5: Steganography with Type Safety
// ============================================================================
interface HiddenMessage {
  id: string;
  encoded: string;
  timestamp: Date;
  method: 'binary' | 'position' | 'alternating';
}

class StegoMessageManager {
  private stego: SteganographyCipher;
  private messages: HiddenMessage[];

  constructor() {
    this.stego = new SteganographyCipher();
    this.messages = [];
  }

  public hideMessage(
    id: string,
    message: string,
    method: 'binary' | 'position' | 'alternating',
    options?: StegoEncodeOptions
  ): HiddenMessage {
    let encoded: string;

    switch (method) {
      case 'binary':
        encoded = this.stego.encodeBinary(message, options);
        break;
      case 'position':
        encoded = this.stego.encodePosition(message, options);
        break;
      case 'alternating':
        encoded = this.stego.encodeAlternating(message, options);
        break;
    }

    const hiddenMsg: HiddenMessage = {
      id,
      encoded,
      timestamp: new Date(),
      method,
    };

    this.messages.push(hiddenMsg);
    return hiddenMsg;
  }

  public revealMessage(id: string): string | null {
    const msg = this.messages.find((m) => m.id === id);
    if (!msg) {
      return null;
    }

    switch (msg.method) {
      case 'binary':
        return this.stego.decodeBinary(msg.encoded);
      case 'position':
        return this.stego.decodePosition(msg.encoded);
      case 'alternating':
        return this.stego.decodeAlternating(msg.encoded);
    }
  }

  public getMessageInfo(id: string): HiddenMessage | undefined {
    return this.messages.find((m) => m.id === id);
  }
}

function example5SteganographyTyped(): void {
  console.log('\n🕵️  Example 5: Type-Safe Steganography');
  console.log('-'.repeat(60));

  const manager = new StegoMessageManager();

  const msg1 = manager.hideMessage('secret1', 'Meeting at noon', 'binary', {
    emojiSet: 'faces',
  });

  const msg2 = manager.hideMessage('secret2', 'Code is 1234', 'position', {
    emojiSet: 'hearts',
  });

  const msg3 = manager.hideMessage('secret3', 'All clear', 'alternating', {
    seed: 42,
  });

  console.log(`Message 1: ${manager.revealMessage('secret1')}`);
  console.log(`Message 2: ${manager.revealMessage('secret2')}`);
  console.log(`Message 3: ${manager.revealMessage('secret3')}`);

  const info = manager.getMessageInfo('secret1');
  if (info) {
    console.log(`\nMessage info: ID=${info.id}, Method=${info.method}, Time=${info.timestamp.toISOString()}`);
  }
}

// ============================================================================
// Example 6: Error Handling with Type Guards
// ============================================================================
function isValidEncodedMessage(encoded: string, cipher: EmojiCipher): boolean {
  return cipher.canDecode(encoded);
}

function safeEncode(message: string, options?: EncodeOptions): string {
  try {
    return encode(message, options);
  } catch (error) {
    if (error instanceof Error) {
      console.error(`Encoding error: ${error.message}`);
    }
    throw error;
  }
}

function safeDecode(encoded: string, options?: DecodeOptions): string | null {
  try {
    return decode(encoded, options);
  } catch (error) {
    if (error instanceof Error) {
      console.error(`Decoding error: ${error.message}`);
    }
    return null;
  }
}

function example6ErrorHandling(): void {
  console.log('\n🛡️  Example 6: Error Handling');
  console.log('-'.repeat(60));

  const cipher = new EmojiCipher();
  const validMessage = 'Hello';
  const encoded = safeEncode(validMessage);

  console.log(`Is valid: ${isValidEncodedMessage(encoded, cipher)}`);
  console.log(`Decoded: ${safeDecode(encoded)}`);

  const randomEmojis = '🚀🛸👽🌌';
  console.log(`Random emojis valid: ${isValidEncodedMessage(randomEmojis, cipher)}`);
  console.log(`Decode random (safe): ${safeDecode(randomEmojis) || 'Failed gracefully'}`);
}

// ============================================================================
// Example 7: Async Operations (simulated)
// ============================================================================
async function encodeAsync(message: string, delay: number = 100): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(encode(message));
    }, delay);
  });
}

async function decodeAsync(encoded: string, delay: number = 100): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(decode(encoded));
    }, delay);
  });
}

async function example7AsyncOperations(): Promise<void> {
  console.log('\n⏱️  Example 7: Async Operations');
  console.log('-'.repeat(60));

  const message = 'Async message';
  console.log(`Original: ${message}`);

  const encoded = await encodeAsync(message, 50);
  console.log(`Encoded: ${encoded}`);

  const decoded = await decodeAsync(encoded, 50);
  console.log(`Decoded: ${decoded}`);
}

// ============================================================================
// Example 8: Batch Processing with Type Safety
// ============================================================================
interface BatchResult {
  original: string;
  encoded: string;
  decoded: string;
  success: boolean;
}

function batchProcess(messages: string[], alphabet: string = 'default'): BatchResult[] {
  const cipher = new EmojiCipher(alphabet);

  return messages.map((message) => {
    try {
      const encoded = cipher.encode(message);
      const decoded = cipher.decode(encoded);
      return {
        original: message,
        encoded,
        decoded,
        success: decoded === message,
      };
    } catch (error) {
      return {
        original: message,
        encoded: '',
        decoded: '',
        success: false,
      };
    }
  });
}

function example8BatchProcessing(): void {
  console.log('\n📦 Example 8: Batch Processing');
  console.log('-'.repeat(60));

  const messages = [
    'Message 1',
    'Message 2',
    'Message 3',
  ];

  const results = batchProcess(messages, 'fun');

  results.forEach((result, index) => {
    console.log(`\nMessage ${index + 1}:`);
    console.log(`  Original: ${result.original}`);
    console.log(`  Encoded:  ${result.encoded}`);
    console.log(`  Success:  ${result.success ? '✅' : '❌'}`);
  });
}

// ============================================================================
// Example 9: Advanced Configuration with Interfaces
// ============================================================================
interface CipherConfig {
  alphabet: string;
  preserveUnknown: boolean;
  strict: boolean;
}

class ConfigurableCipher {
  private cipher: EmojiCipher;
  private config: CipherConfig;

  constructor(config: Partial<CipherConfig> = {}) {
    this.config = {
      alphabet: config.alphabet || 'default',
      preserveUnknown: config.preserveUnknown ?? true,
      strict: config.strict ?? false,
    };
    this.cipher = new EmojiCipher(this.config.alphabet);
  }

  public encode(message: string): string {
    return this.cipher.encode(message, {
      preserveUnknown: this.config.preserveUnknown,
    });
  }

  public decode(encoded: string): string {
    return this.cipher.decode(encoded, {
      strict: this.config.strict,
    });
  }

  public updateConfig(config: Partial<CipherConfig>): void {
    this.config = { ...this.config, ...config };
    if (config.alphabet) {
      this.cipher.setAlphabet(config.alphabet);
    }
  }

  public getConfig(): CipherConfig {
    return { ...this.config };
  }
}

function example9AdvancedConfig(): void {
  console.log('\n⚙️  Example 9: Advanced Configuration');
  console.log('-'.repeat(60));

  const cipher = new ConfigurableCipher({
    alphabet: 'animal',
    preserveUnknown: true,
    strict: false,
  });

  const message = 'Configure me!';
  const encoded = cipher.encode(message);

  console.log(`Config: ${JSON.stringify(cipher.getConfig())}`);
  console.log(`Message: ${message}`);
  console.log(`Encoded: ${encoded}`);
  console.log(`Decoded: ${cipher.decode(encoded)}`);

  cipher.updateConfig({ alphabet: 'fun' });
  console.log(`\nUpdated to 'fun' alphabet`);
  console.log(`Encoded: ${cipher.encode(message)}`);
}

// ============================================================================
// Example 10: Utility Functions with Generics
// ============================================================================
function createMessagePair<T extends string>(
  message: T,
  options?: EncodeOptions
): { original: T; encoded: string } {
  return {
    original: message,
    encoded: encode(message, options),
  };
}

function example10Generics(): void {
  console.log('\n🔧 Example 10: Generic Utilities');
  console.log('-'.repeat(60));

  const pair1 = createMessagePair('Hello');
  const pair2 = createMessagePair('World', { alphabet: 'fun' });

  console.log(`Pair 1: "${pair1.original}" → ${pair1.encoded}`);
  console.log(`Pair 2: "${pair2.original}" → ${pair2.encoded}`);
}

// ============================================================================
// Run all examples
// ============================================================================
async function runAllExamples(): Promise<void> {
  example1TypeSafety();
  example2WithOptions();
  example3ClassBased();
  example4CustomAlphabet();
  example5SteganographyTyped();
  example6ErrorHandling();
  await example7AsyncOperations();
  example8BatchProcessing();
  example9AdvancedConfig();
  example10Generics();

  console.log('\n' + '='.repeat(60));
  console.log('✅ All TypeScript examples completed!');
  console.log('🎓 You now know how to use emoji-cipher with TypeScript!\n');
}

// Run if executed directly
if (require.main === module) {
  runAllExamples().catch(console.error);
}

export {
  SecureMessageHandler,
  StegoMessageManager,
  ConfigurableCipher,
  runAllExamples,
};
