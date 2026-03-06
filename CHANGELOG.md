# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Feature ideas and improvements planned for future releases

### Changed
- Planned breaking changes will be documented here

### Deprecated
- Features planned for removal in future versions

### Removed
- Features removed in development

### Fixed
- Bug fixes in development

### Security
- Security improvements in development

## [1.0.0] - 2024-01-01

### Added
- Initial release of Emoji Cipher
- Core encoding/decoding functionality with `EmojiCipher` class
- Three built-in emoji alphabets (default, fun, animal)
- Custom alphabet creation support
- Steganography module with three modes:
  - Binary mode: Hide messages using emoji pairs
  - Position mode: Compact encoding using emoji indices
  - Alternating mode: Natural-looking sequences with seeds
- Six emoji sets for steganography (faces, hearts, hands, activities, food, nature)
- Command-line interface with 10 commands:
  - `encode` - Encode messages to emojis
  - `decode` - Decode emojis back to text
  - `stego-encode` - Hide messages using steganography
  - `stego-decode` - Extract hidden messages
  - `alphabets` - List available alphabets
  - `emoji-sets` - List emoji sets
  - `interactive` - Interactive REPL mode
  - `demo` - Show usage examples
- Convenience functions for quick encoding/decoding
- Full TypeScript support with type definitions
- Comprehensive test suite (80%+ coverage)
- Detailed documentation:
  - README.md with examples and API reference
  - QUICKSTART.md for getting started quickly
  - CONTRIBUTING.md with development guidelines
  - Example files (basic, steganography, TypeScript)
- File I/O support in CLI (read from/write to files)
- Preserves unknown characters (configurable)
- Multi-byte emoji support (handles complex emojis with modifiers)
- Error handling with strict/non-strict modes

### Technical Details
- Zero runtime dependencies (except commander for CLI)
- Built with TypeScript for type safety
- Jest for testing
- ESLint + Prettier for code quality
- Supports Node.js 14.0.0+
- CommonJS module format

---

## Version History Format

### [X.Y.Z] - YYYY-MM-DD

**Major.Minor.Patch**
- Major: Breaking changes (increment X)
- Minor: New features, backwards compatible (increment Y)
- Patch: Bug fixes, backwards compatible (increment Z)

### Categories
- **Added**: New features
- **Changed**: Changes in existing functionality
- **Deprecated**: Soon-to-be removed features
- **Removed**: Removed features
- **Fixed**: Bug fixes
- **Security**: Security improvements

---

## Future Releases

### Planned for [1.1.0]
- Additional emoji alphabets (space theme, food theme, etc.)
- Compression support for long messages
- Batch encoding/decoding in CLI
- Progress indicators for large files
- Configuration file support (~/.emoji-cipher.json)

### Planned for [1.2.0]
- Advanced steganography modes
- Cover text generation
- Message integrity verification
- Multi-language character support

### Planned for [2.0.0]
- Browser/ESM module support
- Web-based GUI
- Plugin system for custom encoders
- Breaking: API restructuring for better extensibility

---

[Unreleased]: https://github.com/yourusername/emoji-cipher/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/yourusername/emoji-cipher/releases/tag/v1.0.0
