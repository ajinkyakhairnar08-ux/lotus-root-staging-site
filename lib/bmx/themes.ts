import type { ThemeKey } from "./types";

// One colour theme per page, chosen from the page's subject. The design (layout, type,
// components, motion) is shared; only these values change.
type Theme = {
  /** hero / dark band gradient */
  from: string;
  to: string;
  /** accent (buttons, highlights, dots) */
  accent: string;
  /** text colour on top of the accent */
  ink: string;
  /** second glow colour in the hero background */
  glow: string;
};

export const THEMES: Record<ThemeKey, Theme> = {
  azure:      { from: "#0B1A33", to: "#16315E", accent: "#4CC2FF", ink: "#04223A", glow: "#2B6BFF" }, // BIM UK: blueprint blue
  scan:       { from: "#0A1F22", to: "#12373B", accent: "#2EE6C5", ink: "#032B26", glow: "#14B8A6" }, // Scan to BIM: laser mint
  clash:      { from: "#1D1A18", to: "#2E2722", accent: "#FF9A3C", ink: "#3A1D00", glow: "#E5484D" }, // Clash detection: warning amber
  london:     { from: "#1B1030", to: "#2E1A52", accent: "#F6C453", ink: "#3A2A00", glow: "#7C3AED" }, // London: royal purple and gold
  emerald:    { from: "#0C2018", to: "#143A2A", accent: "#43E08E", ink: "#05301A", glow: "#10B981" }, // BIM services: sustainable build
  manchester: { from: "#231413", to: "#3A211D", accent: "#FF7A59", ink: "#3D1100", glow: "#C2410C" }, // Manchester: red brick
  liverpool:  { from: "#2A0F18", to: "#47182A", accent: "#FF5C7A", ink: "#3F0014", glow: "#BE123C" }, // Liverpool: red
  glasgow:    { from: "#171433", to: "#2A2260", accent: "#B197FC", ink: "#1E1050", glow: "#6D28D9" }, // Glasgow: thistle
  cadlime:    { from: "#14181A", to: "#262D30", accent: "#C8F135", ink: "#1E2A00", glow: "#65A30D" }, // CAD London: drafting lime
  mep:        { from: "#12163A", to: "#222A66", accent: "#7C93FF", ink: "#0C1245", glow: "#4F46E5" }, // MEP hub: periwinkle
  hvac:       { from: "#0B2230", to: "#12435A", accent: "#6EE7F9", ink: "#00303C", glow: "#0891B2" }, // HVAC: cooling ice
  electric:   { from: "#1A1A0C", to: "#33310F", accent: "#FFE53D", ink: "#332D00", glow: "#CA8A04" }, // Electrical: electric yellow
  plumb:      { from: "#052E3A", to: "#0B4A5C", accent: "#5B9DFF", ink: "#0A2150", glow: "#0EA5E9" }, // Plumbing: water
  datacentre: { from: "#0A0F0A", to: "#16201A", accent: "#7CFF6B", ink: "#0B2A06", glow: "#22C55E" }, // Data centre: signal green
  fire:       { from: "#2A0C0A", to: "#4D1712", accent: "#FF3B30", ink: "#FFFFFF", glow: "#F97316" }, // Fire safety: flame red
  copper:     { from: "#1E1A17", to: "#33291F", accent: "#E8A76B", ink: "#3A1F05", glow: "#B45309" }, // Shop drawings: copper duct
  blueprint:  { from: "#082032", to: "#0E3A57", accent: "#5DE0E6", ink: "#00363A", glow: "#0284C7" }, // MEP drawings: cyanotype
  bimhub:     { from: "#1A0F2E", to: "#2E1850", accent: "#E879F9", ink: "#3A0A40", glow: "#A21CAF" }, // BIM services hub: magenta
  arch:       { from: "#1E1F1B", to: "#34362F", accent: "#9BD7A6", ink: "#10301A", glow: "#16A34A" }, // Architectural: sage
};

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

function mix(a: [number, number, number], b: [number, number, number], t: number): string {
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * t));
  return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

/** CSS custom properties for a theme (set on the page wrapper). */
export function themeVars(key: ThemeKey): Record<string, string> {
  const t = THEMES[key];
  const acc = hexToRgb(t.accent);
  const from = hexToRgb(t.from);
  const to = hexToRgb(t.to);
  const glow = hexToRgb(t.glow);
  const white: [number, number, number] = [255, 255, 255];
  const black: [number, number, number] = [0, 0, 0];
  return {
    "--dark-a": t.from,
    "--dark-b": t.to,
    "--dark-a-rgb": from.join(","),
    "--acc": t.accent,
    "--acc-rgb": acc.join(","),
    "--acc-ink": t.ink,
    "--acc-mid": mix(acc, black, 0.18),
    // readable accent for text on light surfaces
    "--acc-deep": mix(acc, black, 0.55),
    "--acc-soft": mix(acc, white, 0.82),
    "--glow-rgb": glow.join(","),
    "--ink": mix(from, black, 0.2),
    "--ink-soft": t.to,
    "--body-muted": mix(from, white, 0.16),
    "--card-border": mix(acc, [226, 228, 230], 0.8),
    "--surface-1": mix(acc, [248, 249, 250], 0.93),
    "--surface-2": mix(acc, [243, 244, 245], 0.9),
    "--surface-3": mix(to, [237, 238, 239], 0.92),
  };
}
