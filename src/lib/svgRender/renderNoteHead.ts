

import {
  stepIndexToY,
  pitchNameToStepWithClef,
  pitchNameToAccidental,
  ACCIDENTAL_BASE_X,
  ACCIDENTAL_GLYPH_DX,
  ACCIDENTAL_GLYPH_DY,
  ACCIDENTAL_GLYPH_FONT_SIZE,
  NOTEHEAD_RX,
  NOTEHEAD_RY,
  LEDGER_LINE_OFFSET,
} from "@/lib/layout";

// Unicode-based accidental glyphs with layout tweaks
const accidentalLayout: Record<
  string,
  { glyph: string; dx: number; dy: number; fontSize: number }
> = {
  "quarter-flat":        { glyph: "𝄭", dx: ACCIDENTAL_GLYPH_DX, dy: ACCIDENTAL_GLYPH_DY, fontSize: ACCIDENTAL_GLYPH_FONT_SIZE },
  "flat":                { glyph: "♭", dx: ACCIDENTAL_GLYPH_DX, dy: ACCIDENTAL_GLYPH_DY, fontSize: ACCIDENTAL_GLYPH_FONT_SIZE },
  "three-quarter-flat":  { glyph: "𝄬", dx: ACCIDENTAL_GLYPH_DX, dy: ACCIDENTAL_GLYPH_DY, fontSize: ACCIDENTAL_GLYPH_FONT_SIZE },
  "half-flat":           { glyph: "𝄯", dx: ACCIDENTAL_GLYPH_DX, dy: ACCIDENTAL_GLYPH_DY, fontSize: ACCIDENTAL_GLYPH_FONT_SIZE },
  "natural":             { glyph: "♮", dx: ACCIDENTAL_GLYPH_DX, dy: ACCIDENTAL_GLYPH_DY, fontSize: ACCIDENTAL_GLYPH_FONT_SIZE },
  "half-sharp":          { glyph: "𝄮", dx: ACCIDENTAL_GLYPH_DX, dy: ACCIDENTAL_GLYPH_DY, fontSize: ACCIDENTAL_GLYPH_FONT_SIZE },
  "quarter-sharp":       { glyph: "𝄱", dx: ACCIDENTAL_GLYPH_DX, dy: ACCIDENTAL_GLYPH_DY, fontSize: ACCIDENTAL_GLYPH_FONT_SIZE },
  "sharp":               { glyph: "♯", dx: ACCIDENTAL_GLYPH_DX, dy: ACCIDENTAL_GLYPH_DY, fontSize: ACCIDENTAL_GLYPH_FONT_SIZE },
  "three-quarter-sharp": { glyph: "𝄰", dx: ACCIDENTAL_GLYPH_DX, dy: ACCIDENTAL_GLYPH_DY, fontSize: ACCIDENTAL_GLYPH_FONT_SIZE },
};

/**
 * Render a notehead (with accidentals and ledger lines) as SVG string.
 * @param x x-position (number)
 * @param pitch e.g. "C#4"
 * @param clef "treble" | "bass" | "alto"
 * @param accX optional override for accidental x-position
 * @returns SVG string fragment
 */
export function renderNoteHeadFragment({
  x,
  pitch,
  clef,
  accX,
}: {
  x: number;
  pitch: string;
  clef: "treble" | "bass" | "alto";
  accX?: number;
}): string {
  const step = pitchNameToStepWithClef(pitch, clef) ?? 0;
  const y = stepIndexToY(step);

  const accType = pitchNameToAccidental(pitch);
  const layout = accType ? accidentalLayout[accType] : null;
  const accidentalX = accX ?? ACCIDENTAL_BASE_X;

  // Ledger lines
  const ledgerLines: number[] = [];
  if (step < 0) {
    for (let s = step; s < 0; s++) if (s % 2 === 0) ledgerLines.push(stepIndexToY(s));
  } else if (step > 8) {
    for (let s = 9; s <= step; s++) if (s % 2 === 0) ledgerLines.push(stepIndexToY(s));
  }

  let svg = "";
  // Accidental (skip natural for visual parity)
  if (layout && accType !== "natural") {
    svg += `<text x="${accidentalX + layout.dx}" y="${y + layout.dy}" font-size="${layout.fontSize}" text-anchor="middle" font-family="Bravura, serif, Arial Unicode MS, serif" fill="#222" stroke="none">${layout.glyph}</text>`;
  }
  // Ledger lines
  for (let i = 0; i < ledgerLines.length; ++i) {
    const yLine = ledgerLines[i];
    svg += `<line x1="${x - LEDGER_LINE_OFFSET}" x2="${x + LEDGER_LINE_OFFSET}" y1="${yLine}" y2="${yLine}" stroke="black" stroke-width="1"/>`;
  }
  // Notehead (ensure visible, add stroke="none", tweak rx/ry)
  svg += `<ellipse cx="${x}" cy="${y}" rx="${NOTEHEAD_RX}" ry="${NOTEHEAD_RY}" fill="#111" stroke="none"/>`;
  return svg;
}