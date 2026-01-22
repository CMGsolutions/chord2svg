# Contributing to Chord2SVG

Thank you for your interest in contributing to Chord2SVG! This document outlines how to set up your development environment, submit issues, and create pull requests.

## Getting Started

### Prerequisites
- Node.js 18+ (or 22+)
- npm 9+
- Git

### Development Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/CMGsolutions/chord2svg.git
   cd chord2svg
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

4. **Run linting:**
   ```bash
   npm run lint
   ```

---

## Development Workflow

### Before Starting Work
1. Check [GitHub Issues](https://github.com/CMGsolutions/chord2svg/issues) to avoid duplicate work
2. Create an issue for your feature/bug before starting significant work
3. Fork the repository and create a feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```

### Making Changes

- **Keep commits atomic** — One logical change per commit
- **Write clear commit messages** — Use imperative mood ("Add", "Fix", "Refactor")
- **Test your changes** — Run the web UI and CLI before submitting

### Testing

#### Web UI Testing
1. Modify `testChordPitches` in `src/app/page.tsx`
2. Save and observe live updates
3. Test with different clefs and pitch ranges
4. Verify SVG export works

#### CLI Testing
```bash
npm run cli -- --input inputs/chords.json
ls -la outputs/
```

#### Regenerate Pitch Tables (if modified)
```bash
npx ts-node -P tsconfig.cli.json scripts/generatePitchTable.ts
```

---

## Code Style

### TypeScript
- Use explicit types where possible
- Avoid `any` type
- Use interfaces for data structures
- Follow Next.js conventions

### File Structure
```
src/
├── lib/          # Core algorithms and utilities
├── components/   # React components
└── app/          # Next.js app pages
```

### Constants
All magic numbers and configuration values must be extracted to `src/lib/layout.ts`. See the layout file for examples.

### Documentation
- Add JSDoc comments to exported functions
- Include parameter descriptions and return types
- Keep comments aligned with current code

---

## Submitting Changes

### Pull Request Process

1. **Update your branch** with latest main:
   ```bash
   git fetch origin
   git rebase origin/main
   ```

2. **Push to your fork:**
   ```bash
   git push origin feature/your-feature-name
   ```

3. **Create a Pull Request** with:
   - Descriptive title
   - Reference related issues (`Fixes #123`)
   - Summary of changes
   - Testing notes

4. **Address feedback** from reviewers

---

## Reporting Issues

### Bug Reports
Please include:
- **Description:** What went wrong?
- **Steps to reproduce:** How can we verify the bug?
- **Expected behavior:** What should have happened?
- **Actual behavior:** What actually happened?
- **Environment:** OS, Node version, browser (if web UI)
- **Screenshots/SVG output:** Attach examples

### Feature Requests
Please include:
- **Use case:** Why is this needed?
- **Proposed solution:** How should it work?
- **Alternatives:** Any other approaches considered?

---

## Project Structure Overview

- **`src/lib/`** — Core rendering algorithms
- **`src/components/`** — React UI components
- **`src/app/`** — Next.js pages (web interface)
- **`bin/`** — CLI entry point
- **`scripts/`** — Maintenance utilities
- **`inputs/`** — Example test data
- **`outputs/`** — Generated SVG files (not committed)

---

## Key Algorithms

### Notehead Positioning (`src/lib/checkNoteCollisions.ts`)
- Pass 1: Alternating columns for stacked intervals
- Pass 2: 3-column backcheck for remaining collisions

### Accidental Placement (`src/lib/checkAccidentalCollisions.ts`)
- Fanning: Cluster nearby accidentals
- Recursive backfill: Reclaim unused space
- Multi-column evaluation: Find optimal fit

### Rendering (`src/lib/svgRender/`)
- All rendering is pure SVG computation
- No external notation libraries

---

## Questions?

- Check the [README](README.md) for architecture details
- Search [existing issues](https://github.com/CMGsolutions/chord2svg/issues)
- Open a discussion for general questions

Thank you for contributing!
