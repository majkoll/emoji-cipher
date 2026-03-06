#!/usr/bin/env node

/**
 * Emoji Cipher CLI
 */

import { Command } from 'commander';
import * as fs from 'fs';
import * as path from 'path';
import { EmojiCipher, encode, decode } from './cipher';
import {
  encodeBinary,
  decodeBinary,
  encodePosition,
  decodePosition,
  encodeAlternating,
  decodeAlternating,
} from './steganography';
import { listAlphabets, STEGO_EMOJIS } from './alphabets';

const program = new Command();

// Read package.json for version
const packageJson = JSON.parse(fs.readFileSync(path.join(__dirname, '../package.json'), 'utf-8'));

program
  .name('emoji-cipher')
  .description('🔐 Encrypt and decrypt messages using emoji sequences')
  .version(packageJson.version);

/**
 * Encode command
 */
program
  .command('encode')
  .description('Encode a message into emojis')
  .argument('<message>', 'Message to encode')
  .option('-a, --alphabet <name>', 'Alphabet to use (default, fun, animal)', 'default')
  .option('-o, --output <file>', 'Output to file instead of stdout')
  .option('--no-preserve', 'Do not preserve unknown characters')
  .action((message: string, options: any) => {
    try {
      const encoded = encode(message, {
        alphabet: options.alphabet,
        preserveUnknown: options.preserve !== false,
      });

      if (options.output) {
        fs.writeFileSync(options.output, encoded, 'utf-8');
        console.log(`✅ Encoded message written to ${options.output}`);
      } else {
        console.log(encoded);
      }
    } catch (error) {
      console.error('❌ Error:', (error as Error).message);
      process.exit(1);
    }
  });

/**
 * Decode command
 */
program
  .command('decode')
  .description('Decode an emoji message')
  .argument('<message>', 'Emoji message to decode')
  .option('-a, --alphabet <name>', 'Alphabet to use (default, fun, animal)', 'default')
  .option('-i, --input <file>', 'Read from file instead of argument')
  .option('-o, --output <file>', 'Output to file instead of stdout')
  .option('--strict', 'Strict mode - fail on unknown emojis')
  .action((message: string, options: any) => {
    try {
      let input = message;

      if (options.input) {
        input = fs.readFileSync(options.input, 'utf-8');
      }

      const decoded = decode(input, {
        alphabet: options.alphabet,
        strict: options.strict,
      });

      if (options.output) {
        fs.writeFileSync(options.output, decoded, 'utf-8');
        console.log(`✅ Decoded message written to ${options.output}`);
      } else {
        console.log(decoded);
      }
    } catch (error) {
      console.error('❌ Error:', (error as Error).message);
      process.exit(1);
    }
  });

/**
 * Steganography encode command
 */
program
  .command('stego-encode')
  .description('Hide a message using steganography')
  .argument('<message>', 'Message to hide')
  .option('-m, --mode <mode>', 'Steganography mode (binary, position, alternating)', 'binary')
  .option(
    '-s, --set <name>',
    'Emoji set to use (faces, hearts, hands, activities, food, nature)',
    'faces'
  )
  .option('-o, --output <file>', 'Output to file instead of stdout')
  .option('--seed <number>', 'Random seed for reproducible results', parseInt)
  .action((message: string, options: any) => {
    try {
      const opts = {
        emojiSet: options.set,
        seed: options.seed,
      };

      let encoded: string;

      switch (options.mode) {
        case 'binary':
          encoded = encodeBinary(message, opts);
          break;
        case 'position':
          encoded = encodePosition(message, opts);
          break;
        case 'alternating':
          encoded = encodeAlternating(message, opts);
          break;
        default:
          throw new Error(`Unknown mode: ${options.mode}`);
      }

      if (options.output) {
        fs.writeFileSync(options.output, encoded, 'utf-8');
        console.log(`✅ Hidden message written to ${options.output}`);
      } else {
        console.log(encoded);
      }
    } catch (error) {
      console.error('❌ Error:', (error as Error).message);
      process.exit(1);
    }
  });

/**
 * Steganography decode command
 */
program
  .command('stego-decode')
  .description('Extract a hidden message')
  .argument('<message>', 'Emoji message to decode')
  .option('-m, --mode <mode>', 'Steganography mode (binary, position, alternating)', 'binary')
  .option(
    '-s, --set <name>',
    'Emoji set to use (faces, hearts, hands, activities, food, nature)',
    'faces'
  )
  .option('-i, --input <file>', 'Read from file instead of argument')
  .option('-o, --output <file>', 'Output to file instead of stdout')
  .action((message: string, options: any) => {
    try {
      let input = message;

      if (options.input) {
        input = fs.readFileSync(options.input, 'utf-8');
      }

      const opts = {
        emojiSet: options.set,
      };

      let decoded: string;

      switch (options.mode) {
        case 'binary':
          decoded = decodeBinary(input, opts);
          break;
        case 'position':
          decoded = decodePosition(input, opts);
          break;
        case 'alternating':
          decoded = decodeAlternating(input, opts);
          break;
        default:
          throw new Error(`Unknown mode: ${options.mode}`);
      }

      if (options.output) {
        fs.writeFileSync(options.output, decoded, 'utf-8');
        console.log(`✅ Decoded message written to ${options.output}`);
      } else {
        console.log(decoded);
      }
    } catch (error) {
      console.error('❌ Error:', (error as Error).message);
      process.exit(1);
    }
  });

/**
 * List alphabets command
 */
program
  .command('alphabets')
  .description('List available emoji alphabets')
  .action(() => {
    console.log('📚 Available alphabets:');
    const alphabets = listAlphabets();
    alphabets.forEach((name) => {
      console.log(`  - ${name}`);
    });
  });

/**
 * List emoji sets command
 */
program
  .command('emoji-sets')
  .description('List available emoji sets for steganography')
  .action(() => {
    console.log('🎨 Available emoji sets for steganography:');
    Object.keys(STEGO_EMOJIS).forEach((name) => {
      const set = STEGO_EMOJIS[name as keyof typeof STEGO_EMOJIS];
      console.log(`  - ${name} (${set.length} emojis)`);
      console.log(`    Preview: ${set.slice(0, 8).join(' ')}`);
    });
  });

/**
 * Interactive mode
 */
program
  .command('interactive')
  .alias('i')
  .description('Start interactive mode')
  .action(() => {
    console.log('🔐 Emoji Cipher - Interactive Mode');
    console.log('==================================\n');
    console.log('Commands:');
    console.log('  encode <message>     - Encode a message');
    console.log('  decode <message>     - Decode a message');
    console.log('  alphabet <name>      - Change alphabet');
    console.log('  help                 - Show this help');
    console.log('  exit                 - Exit interactive mode\n');

    const readline = require('readline');
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      prompt: '🔐 > ',
    });

    let currentAlphabet = 'default';
    const cipher = new EmojiCipher(currentAlphabet);

    rl.prompt();

    rl.on('line', (line: string) => {
      const trimmed = line.trim();
      const parts = trimmed.split(' ');
      const command = parts[0];
      const args = parts.slice(1).join(' ');

      try {
        switch (command) {
          case 'encode':
            if (!args) {
              console.log('Usage: encode <message>');
            } else {
              console.log(cipher.encode(args));
            }
            break;

          case 'decode':
            if (!args) {
              console.log('Usage: decode <message>');
            } else {
              console.log(cipher.decode(args));
            }
            break;

          case 'alphabet':
            if (!args) {
              console.log(`Current alphabet: ${currentAlphabet}`);
              console.log(`Available: ${listAlphabets().join(', ')}`);
            } else {
              cipher.setAlphabet(args);
              currentAlphabet = args;
              console.log(`✅ Switched to ${args} alphabet`);
            }
            break;

          case 'help':
            console.log('Commands:');
            console.log('  encode <message>     - Encode a message');
            console.log('  decode <message>     - Decode a message');
            console.log('  alphabet <name>      - Change alphabet');
            console.log('  help                 - Show this help');
            console.log('  exit                 - Exit interactive mode');
            break;

          case 'exit':
          case 'quit':
            console.log('👋 Goodbye!');
            rl.close();
            return;

          case '':
            break;

          default:
            console.log(`Unknown command: ${command}`);
            console.log('Type "help" for available commands');
        }
      } catch (error) {
        console.error('❌ Error:', (error as Error).message);
      }

      rl.prompt();
    });

    rl.on('close', () => {
      process.exit(0);
    });
  });

/**
 * Demo command - show examples
 */
program
  .command('demo')
  .description('Show usage examples')
  .action(() => {
    console.log('🔐 Emoji Cipher - Examples\n');

    console.log('1️⃣  Basic encoding:');
    const msg1 = 'Hello World!';
    const enc1 = encode(msg1);
    console.log(`   Message: ${msg1}`);
    console.log(`   Encoded: ${enc1}`);
    console.log(`   Decoded: ${decode(enc1)}\n`);

    console.log('2️⃣  Using different alphabets:');
    const msg2 = 'secret';
    console.log(`   Message: ${msg2}`);
    console.log(`   Default: ${encode(msg2, { alphabet: 'default' })}`);
    console.log(`   Fun:     ${encode(msg2, { alphabet: 'fun' })}`);
    console.log(`   Animal:  ${encode(msg2, { alphabet: 'animal' })}\n`);

    console.log('3️⃣  Steganography (hiding messages):');
    const msg3 = 'hi';
    const stego1 = encodeBinary(msg3, { emojiSet: 'faces' });
    console.log(`   Message: ${msg3}`);
    console.log(`   Hidden:  ${stego1}`);
    console.log(`   Decoded: ${decodeBinary(stego1, { emojiSet: 'faces' })}\n`);

    console.log('4️⃣  Position-based steganography:');
    const msg4 = 'OK';
    const stego2 = encodePosition(msg4, { emojiSet: 'hearts' });
    console.log(`   Message: ${msg4}`);
    console.log(`   Hidden:  ${stego2}`);
    console.log(`   Decoded: ${decodePosition(stego2, { emojiSet: 'hearts' })}\n`);

    console.log('💡 Try it yourself:');
    console.log('   emoji-cipher encode "your message"');
    console.log('   emoji-cipher decode "🏠🦅🦁🦁🐙"');
    console.log('   emoji-cipher stego-encode "secret" --mode binary');
    console.log('   emoji-cipher interactive');
  });

// Parse arguments
program.parse();
