# Chord2SVG

*by Carlos Mauro — CMG Solutions*

[![license: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![node](https://img.shields.io/badge/node-%3E%3D18-brightgreen)](https://nodejs.org/en/download)

A high-efficiency, algorithmic engine that renders chord stacks in staff notation as SVG. Built for batch music engraving, research tooling, and programmatic integration without heavyweight GUI notation software.

## TL;DR

- **Web UI:** `npm run dev` → `http://localhost:3000`
- **CLI:** `npm run cli -- --input inputs/chords.json`
- **Pitch format:** `[Note][Accidental][QuartertoneAlteration]{Octave}` (e.g., `C4`, `Bb-4`, `F#+4`)
- **Output:** SVG files with engraving-level precision and automatic collision handling

## Why This Project?

- **Algorithmic Precision:** Direct computation of optimal notehead and accidental positions with no manual correction
- **Batch Generation:** Render hundreds of chords with consistent spacing in milliseconds
- **Independence:** No need for Finale, Sibelius, Dorico, or MuseScore
- **Programmatic Control:** Full code-based control over notation rules and layout aesthetics
- **Integration-Ready:** Works purely through SVG computation for easy integration into custom tools and websites

## Features

### Notehead Placement Engine
- Multi-pass collision detection with alternating column logic
- 3-column backcheck for complex cluster chords
- Accurate staff calibration for treble, bass, and alto clefs
- Automatic ledger line rendering for notes outside the staff

### Advanced Accidental Placement
- Iterative fanning algorithm for accidental clustering
- Recursive backfill optimization for space reclamation
- Multi-column evaluation for optimal positioning
- Support for sharps, flats, quarter-tones, and three-quarter-tones

### Multiple Interfaces
- **Web UI:** Live preview with clef selector and SVG export
- **CLI:** Batch processing from JSON input files with automatic clef detection
- **Programmatic API:** Direct integration via React components

---

## Quick Start

### 1. Web UI

```bash
npm install
npm run dev
# Open http://localhost:3000
```

- Modify `testChordPitches` in `src/app/page.tsx` for live updates
- Select different clefs from the dropdown
- Click "Download SVG" to export

### 2. CLI (Batch Processing)

```bash
npm run cli -- --input inputs/chords.json
ls -la outputs/
```

**Input format** (`inputs/chords.json`):
```json
{
  "chords": [
    { "notes": ["C4", "E4", "G4"], "clef": "treble" },
    { "notes": ["F3", "A3", "C4"], "clef": "bass" },
    { "notes": ["Bb4", "D5", "F5"] }
  ]
}
```

The CLI auto-detects clef if not specified and generates SVG files to `outputs/`.

### 3. Programmatic Usage

```tsx
import SVGChordRenderer from "@/components/SVGChordRenderer";

export default function MyApp() {
  return (
    <SVGChordRenderer
      notes={["C4", "E4", "G4"]}
      clef="treble"
      scale={1.5}
      onSVGReady={(svg) => console.log(svg)}
    />
  );
}
```

---

## Pitch Notation Reference

Format: `[PitchClass][Alteration][QuartertoneAlteration]{Octave}`

**Examples:**
- `C4` — C natural, octave 4
- `Bb4` — B flat
- `F#+4` — F sharp with quarter-tone sharp
- `E-5` — E quarter-tone flat (half-flat)
- `Db-3` — D flat with quarter-tone flat

**Supported accidentals:**
- Standard: `b` (flat), `#` (sharp), (natural)
- Quarter-tones: `-` (half-flat), `+` (half-sharp)
- Combinations: `b-` (three-quarter-flat), `#+` (three-quarter-sharp)

---

## Architecture

Chord2SVG uses a 4-layer architecture:

| Layer | Component | Purpose |
|-------|-----------|---------|
| **1: Config** | `src/lib/layout.ts` | 16+ constants for spacing, dimensions, thresholds |
| **2: Algorithms** | `src/lib/checkNoteCollisions.ts`, `checkAccidentalCollisions.ts` | Collision detection and optimal positioning |
| **3: Rendering** | `src/lib/svgRender/` | Pure SVG generation (staff, clef, noteheads, accidentals) |
| **4: Integration** | `src/components/SVGChordRenderer.tsx`, `src/app/page.tsx`, `bin/chord2svg.ts` | Web UI, CLI, React component |

### Directory Structure

```
chord2svg/
├── bin/
│   └── chord2svg.ts               # CLI entry point
├── scripts/
│   └── generatePitchTable.ts       # Maintenance utility
├── src/
│   ├── app/
│   │   ├── page.tsx               # Web UI
│   │   └── globals.css
│   ├── components/
│   │   └── SVGChordRenderer.tsx    # React component
│   └── lib/
│       ├── layout.ts              # Global configuration
│       ├── pitchTable.json        # Pitch mappings
│       ├── checkNoteCollisions.ts
│       ├── checkAccidentalCollisions.ts
│       └── svgRender/
│           ├── renderChord.ts
│           ├── renderStaff.ts
│           ├── renderClef.ts
│           └── renderNoteHead.ts
├── inputs/
│   └── chords.json                # Example input
├── outputs/                       # Generated SVGs (auto-created)
├── package.json
├── CONTRIBUTING.md
├── CHANGELOG.md
└── README.md
```

---

## Configuration & Customization

All rendering parameters are centralized in `src/lib/layout.ts`:

- **Spacing:** `NOTE_COLLISION_OFFSET`, `ACCIDENTAL_LEFT_OFFSET`
- **Dimensions:** `SVG_WIDTH`, `SVG_HEIGHT`, `NOTEHEAD_RX`, `NOTEHEAD_RY`
- **Thresholds:** `CLEF_DETECT_BASS_THRESHOLD`, `CLEF_DETECT_ALTO_THRESHOLD`

Adjust these constants to globally change spacing, sizes, and detection logic without modifying rendering code.

---

## Maintenance

### Regenerate Pitch Tables

If you modify accidental definitions or extend octave range:

```bash
npx ts-node -P tsconfig.cli.json scripts/generatePitchTable.ts
```

This regenerates `src/lib/pitchTable.json` with all pitch-to-step mappings.

---

## Testing

```bash
# Web UI test
npm run dev
# Modify testChordPitches in src/app/page.tsx and observe live updates

# CLI test
npm run cli -- --input inputs/chords.json
ls -la outputs/

# Linting
npm run lint
```

---

## Project Files & Purposes

| File | Purpose |
|------|---------|
| `src/lib/checkNoteCollisions.ts` | Notehead positioning algorithm (multi-pass, 3-column model) |
| `src/lib/checkAccidentalCollisions.ts` | Accidental placement algorithm (fanning + backfill) |
| `src/lib/layout.ts` | Global configuration and utility functions |
| `src/lib/pitchTable.json` | Precomputed pitch-to-step mappings |
| `src/lib/svgRender/*` | SVG generation modules (staff, clef, noteheads, chords) |
| `bin/chord2svg.ts` | CLI entry point for batch processing |
| `scripts/generatePitchTable.ts` | Utility to regenerate pitch mappings |
| `src/components/SVGChordRenderer.tsx` | React component for UI integration |

---

## Contributing
See [CONTRIBUTING.md](CONTRIBUTING.md) for development setup, testing guidelines, and code style.

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for release history and planned features.

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## Contact & Support

- **Issues & Bugs:** [GitHub Issues](https://github.com/CMGsolutions/chord2svg/issues)
- **Questions & Discussions:** [GitHub Discussions](https://github.com/CMGsolutions/chord2svg/discussions)
