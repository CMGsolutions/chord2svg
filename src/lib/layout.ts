import pitchTable from "@/lib/pitchTable.json";

// === Staff Geometry ===
export const STAFF_TOP_Y = 40;        // Y position of the top staff line
export const STAFF_LINE_SPACING = 10; // Vertical distance between staff lines
export const STAFF_DEFAULT_WIDTH = 120; // Default staff width

// === SVG Dimensions ===
export const SVG_WIDTH = 220;        // Default SVG viewBox width
export const SVG_HEIGHT = 200;       // SVG viewBox height
export const SVG_CONTAINER_SIZE = 200; // Container width/height for UI rendering

// === Horizontal Layout ===
export const NOTE_BASE_X = 100;      // Default X position for noteheads
export const NOTE_COLLISION_OFFSET = 15; // Horizontal shift when notes collide
export const FALLBACK_X_POSITION = 90; // Fallback X position when position not found

// === Accidental Layout ===
export const ACCIDENTAL_BASE_X = 100;         // Default X position for accidental column
export const ACCIDENTAL_LEFT_OFFSET = 12;    // Horizontal left shift when accidentals collide
export const ACCIDENTAL_DYNAMIC_MULTIPLIER = 2; // Multiplier for close vertical accidental spacing (Δstep < 2)
export const ACCIDENTAL_STEP_TOLERANCE = 6; // Threshold for vertical distance (steps) between auto accidental managament

// === Notehead Rendering ===
export const NOTEHEAD_RX = 8;         // Notehead ellipse X-radius
export const NOTEHEAD_RY = 5;         // Notehead ellipse Y-radius
export const LEDGER_LINE_OFFSET = 12; // Ledger line horizontal offset from notehead center

// === Accidental Glyph Layout ===
export const ACCIDENTAL_GLYPH_DX = -17;      // Accidental horizontal offset
export const ACCIDENTAL_GLYPH_DY = 0;        // Accidental vertical offset
export const ACCIDENTAL_GLYPH_FONT_SIZE = 35; // Accidental glyph font size
export const CLEF_FONT_SIZE = 40;    // Clef glyph font size
export const CLEF_X_POSITION = 2;    // Clef X position

// === Clef Detection Thresholds (midicents) ===
export const CLEF_DETECT_BASS_THRESHOLD = 5200;   // Below this = bass clef
export const CLEF_DETECT_ALTO_THRESHOLD = 6500;   // Below this = alto clef; above = treble

// === UI Rendering ===
export const DEFAULT_SCALE = 1;      // Default scale for SVG rendering


type PitchEntry = {
  name: string;
  midicent: number;
  step: number;
  accidental: string;
};

const pitchLookup: Record<string, PitchEntry> = {};
for (const entry of pitchTable) {
  pitchLookup[entry.name] = entry;
}

export function pitchNameToY(pitch: string): number {
  const entry = pitchLookup[pitch];
  if (!entry) {
    console.warn(`Unknown pitch name: ${pitch}`);
    return STAFF_TOP_Y + STAFF_LINE_SPACING * 4; // default to middle line
  }
  return stepIndexToY(entry.step);
}

export function stepIndexToY(step: number): number {
  return STAFF_TOP_Y + STAFF_LINE_SPACING * (4 - step / 2);
}

export function pitchNameToStep(pitch: string): number | null {
  return pitchLookup[pitch]?.step ?? null;
}

export function pitchNameToMidicent(pitch: string): number | null {
  return pitchLookup[pitch]?.midicent ?? null;
}

export function pitchNameToAccidental(pitch: string): string | null {
  return pitchLookup[pitch]?.accidental ?? null;
}

export function pitchNameToStepWithClef(
  pitch: string,
  clef: "treble" | "bass" | "alto"
): number | null {
  const step = pitchNameToStep(pitch);
  if (step === null) return null;

  const clefOffsets: Record<typeof clef, number> = {
    treble: 0,
    bass: +12,
    alto: +6,
  };

  return step + clefOffsets[clef];
}