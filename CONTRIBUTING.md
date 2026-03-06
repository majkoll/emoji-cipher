# Contributing to Emoji Cipher 🤝

Thank you for your interest in contributing to Emoji Cipher! We welcome contributions from everyone.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Making Changes](#making-changes)
- [Testing](#testing)
- [Submitting Changes](#submitting-changes)
- [Coding Standards](#coding-standards)
- [Project Structure](#project-structure)

## Code of Conduct

This project adheres to a Code of Conduct that all contributors are expected to follow. Please be respectful and constructive in all interactions.

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/emoji-cipher.git
   cd emoji-cipher
   ```
3. **Add the upstream repository**:
   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/emoji-cipher.git
   ```

## Development Setup

### Prerequisites

- Node.js 14.x or higher
- npm, yarn, or pnpm

### Installation

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Run tests
npm test

# Run tests in watch mode
npm run test:watch
```

### Development Workflow

```bash
# Start development mode (watch for changes)
npm run dev

# Run linting
npm run lint

# Format code
npm run format
```

## Making Changes

### Branch Naming

Use descriptive branch names:
- `feature/add-new-alphabet` - for new features
- `fix/decoding-issue` - for bug fixes
- `docs/update-readme` - for documentation
- `refactor/simplify-cipher` - for refactoring

### Commit Messages

Write clear, descriptive commit messages:

```
type(scope): Brief description

Detailed explanation if needed.

Fixes #123
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

Examples:
```
feat(alphabets): Add space-themed emoji alphabet
fix(decoder): Handle multi-byte emoji correctly
docs(readme): Add steganography examples
test(cipher): Add edge case tests for empty strings
```

## Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test -- cipher.test.ts

# Run tests in watch mode
npm run test:watch
```

### Writing Tests

- Place tests next to the code they test (e.g., `cipher.ts` → `cipher.test.ts`)
- Use descriptive test names
- Follow the Arrange-Act-Assert pattern
- Test edge cases and error conditions

Example:
```typescript
describe('EmojiCipher', () => {
  describe('encode', () => {
    it('should encode a simple message', () => {
      // Arrange
      const cipher = new EmojiCipher();
      const message = 'hello';

      // Act
      const encoded = cipher.encode(message);

      // Assert
      expect(encoded).toBeTruthy();
      expect(encoded).not.toBe(message);
    });
  });
});
```

## Submitting Changes

### Pull Request Process

1. **Update your fork**:
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Make your changes** on a new branch

3. **Ensure all tests pass**:
   ```bash
   npm test
   npm run build
   npm run lint
   ```

4. **Commit your changes** with clear messages

5. **Push to your fork**:
   ```bash
   git push origin your-branch-name
   ```

6. **Create a Pull Request** on GitHub

### Pull Request Guidelines

- **Title**: Clear and descriptive
- **Description**: Explain what and why
  - What problem does this solve?
  - How does it solve it?
  - Any breaking changes?
  - Screenshots if applicable
- **Link issues**: Reference related issues
- **Tests**: Include tests for new functionality
- **Documentation**: Update README if needed

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tests pass locally
- [ ] Added new tests
- [ ] Updated existing tests

## Checklist
- [ ] Code follows project style
- [ ] Self-reviewed the code
- [ ] Commented complex code
- [ ] Updated documentation
- [ ] No new warnings
```

## Coding Standards

### TypeScript Guidelines

- Use TypeScript strict mode
- Define interfaces for options and configurations
- Avoid `any` type when possible
- Export types alongside implementations
- Use meaningful variable and function names

### Code Style

- Use 2 spaces for indentation
- Use single quotes for strings
- Add semicolons
- Maximum line length: 100 characters
- Use trailing commas in multiline structures

Example:
```typescript
export interface EncodeOptions {
  alphabet?: string | EmojiAlphabet;
  preserveUnknown?: boolean;
}

export function encode(message: string, options: EncodeOptions = {}): string {
  const cipher = new EmojiCipher(options.alphabet);
  return cipher.encode(message, options);
}
```

### Documentation

- Add JSDoc comments for public APIs
- Include examples in documentation
- Keep README up to date
- Document complex algorithms

Example:
```typescript
/**
 * Encode a message into emoji
 * 
 * @param message - The text message to encode
 * @param options - Encoding options
 * @returns The encoded emoji string
 * 
 * @example
 * ```typescript
 * const encoded = encode('Hello', { alphabet: 'fun' });
 * console.log(encoded); // 🎭🎁🎸🎸🎼
 * ```
 */
export function encode(message: string, options?: EncodeOptions): string {
  // Implementation
}
```

## Project Structure

```
emoji-cipher/
├── src/
│   ├── alphabets.ts        # Emoji alphabet definitions
│   ├── cipher.ts            # Core encoding/decoding logic
│   ├── steganography.ts     # Steganography functionality
│   ├── index.ts             # Main exports
│   ├── cli.ts               # CLI implementation
│   ├── *.test.ts            # Test files
├── examples/                # Usage examples
├── dist/                    # Compiled output (gitignored)
├── package.json
├── tsconfig.json
├── jest.config.js
└── README.md
```

### Key Files

- `alphabets.ts` - Define emoji mappings here
- `cipher.ts` - Core encoding/decoding algorithms
- `steganography.ts` - Steganography modes
- `cli.ts` - Command-line interface
- `index.ts` - Public API exports

## Adding New Features

### Adding a New Alphabet

1. Define the mapping in `src/alphabets.ts`:
   ```typescript
   const SPACE_ALPHABET_MAP: Record<string, string> = {
     'a': '🚀', 'b': '🛸', // ... etc
   };
   ```

2. Add to `ALPHABETS` object:
   ```typescript
   export const ALPHABETS = {
     default: createAlphabet('default', DEFAULT_ALPHABET_MAP),
     fun: createAlphabet('fun', FUN_ALPHABET_MAP),
     space: createAlphabet('space', SPACE_ALPHABET_MAP), // Add this
   };
   ```

3. Add tests in `src/alphabets.test.ts` or `src/cipher.test.ts`

4. Update documentation in README.md

### Adding a New Steganography Mode

1. Add method to `SteganographyCipher` class in `src/steganography.ts`
2. Add convenience functions
3. Add tests
4. Update CLI commands if needed
5. Document in README.md

## Questions?

- Open an issue for questions
- Check existing issues and PRs
- Read the README thoroughly

## Recognition

Contributors will be recognized in:
- GitHub contributors list
- Release notes for significant contributions
- README acknowledgments section

Thank you for contributing! 🎉
