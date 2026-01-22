      

import { STAFF_LINE_SPACING, STAFF_TOP_Y, STAFF_DEFAULT_WIDTH } from "@/lib/layout";

/**
 * Render the staff as five SVG lines.
 * @param width staff width (default STAFF_DEFAULT_WIDTH)
 * @returns SVG string fragment
 */
export function renderStaffFragment(width: number = STAFF_DEFAULT_WIDTH): string {
  let svg = "";
  for (let line = 0; line < 5; ++line) {
    const y = STAFF_TOP_Y + line * STAFF_LINE_SPACING;
    svg += `<line x1="0" x2="${width}" y1="${y}" y2="${y}" stroke="black" stroke-width="1"/>`;
  }
  return svg;
}