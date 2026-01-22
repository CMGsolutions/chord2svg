# Changelog

All notable changes to Chord2SVG will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [0.1.0] - 2026-01-22

### Added
- **Notehead Positioning Engine**
  - Multi-pass collision detection algorithm
  - Alternating column logic for stacked intervals
  - 3-column backcheck for complex chord clusters
  - Support for treble, bass, and alto clefs
  - Accurate staff calibration and ledger line rendering

- **Advanced Accidental Placement**
  - Iterative fanning algorithm for accidental clustering
  - Recursive backfill optimization for space reclamation
  - Multi-column evaluation for optimal positioning
  - Support for sharps, flats, quarter-tones, and three-quarter-tones

- **Web Interface**
  - Live chord preview with real-time rendering
  - Clef selector (treble, bass, alto)
  - SVG export functionality
  - React-based UI with Tailwind CSS styling

- **CLI for Batch Processing**
  - Automatic clef detection based on pitch range
  - Batch SVG generation from JSON input files
  - Programmatic integration support

- **Comprehensive Configuration System**
  - Centralized layout constants in `src/lib/layout.ts`
  - 16+ configurable parameters for fine-tuning
  - Easy global adjustments without code changes

- **Pitch Support**
  - All octaves (0-8) with musical note names
  - Quarter-tone accidentals (half-flat, half-sharp)
  - Three-quarter-tone accidentals
  - Scientific pitch notation (C4 = middle C)

- **Project Documentation**
  - Detailed README with architecture overview
  - Layer-based design documentation
  - Data flow diagrams
  - Contributing guidelines
  - Maintenance utilities documentation

### Infrastructure
- Next.js 15.5.2 with Turbopack
- TypeScript for type safety
- ESLint for code quality
- Tailwind CSS for styling
- MIT License
- Path aliases for clean imports

---

## Planned Features (Future Releases)

- [ ] Additional clef types (treble 8va, alto variants)
- [ ] Transposition support
- [ ] Dynamic sizing based on chord complexity
- [ ] Stem and beam rendering for note sequences
- [ ] Performance optimizations for large batches
- [ ] Web API for remote rendering
- [ ] VSCode extension for inline preview
- [ ] Export to MusicXML or Lilypond formats

---

## Known Limitations (v0.1.0)

- Single-chord rendering only (no sequences or measures)
- No horizontal alignment across multiple chords
- Limited to staff notation (no tab notation)
- Quarter-tone support in rendering only (pitch data is computed, visual support may vary)

---

## How to Report Issues

If you encounter bugs or have feature requests, please open an issue on [GitHub](https://github.com/CMGsolutions/chord2svg/issues) with:
- Clear description of the issue
- Steps to reproduce (or example input)
- Expected vs. actual behavior
- Environment details (OS, Node version, browser if applicable)
