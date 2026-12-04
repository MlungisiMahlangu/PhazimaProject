/**
 * Geometry for the vector recreation of the Phazima business-card logo.
 * Shared by the React components and `scripts/build-brand-assets.ts`, so the
 * static exports always match the in-app lockups.
 *
 * Unit system: every variant is authored in its own `viewBox`; keep proportions
 * rather than exact pixel values.
 */

export type Wire = {
  from: readonly [number, number];
  to: readonly [number, number];
  color: "phaseRed" | "phaseYellow" | "phaseBlue";
  dotRadius: number;
};

export type Earth = {
  stemFromY: number;
  stemToY: number;
  bars: readonly { y: number; width: number }[];
  strokeWidth: number;
};

export type LockupGeometry = {
  viewBox: string;
  strokeWidth: number;
  line: { y: number; x1: number; x2: number };
  leftDot: { x: number; y: number; r: number };
  node: { x: number; y: number; r: number };
  name: { text: string; x: number; y: number; size: number; length: number; weight: number };
  subtitle?: { text: string; x: number; y: number; size: number; length: number; weight: number };
  wires: readonly Wire[];
  earth: Earth;
};

export const LOGO_FULL: LockupGeometry = {
  viewBox: "0 0 1440 180",
  strokeWidth: 5,
  line: { y: 118, x1: 14, x2: 1380 },
  leftDot: { x: 14, y: 118, r: 6 },
  node: { x: 1380, y: 118, r: 9 },
  name: {
    text: "PHAZIMA ELECTRICAL PROJECTS",
    x: 30,
    y: 106,
    size: 80,
    length: 1270,
    weight: 700,
  },
  wires: [
    { from: [1380, 118], to: [1346, 48], color: "phaseRed", dotRadius: 7 },
    { from: [1380, 118], to: [1380, 36], color: "phaseYellow", dotRadius: 7 },
    { from: [1380, 118], to: [1414, 50], color: "phaseBlue", dotRadius: 7 },
  ],
  earth: {
    stemFromY: 127,
    stemToY: 142,
    bars: [
      { y: 142, width: 62 },
      { y: 152, width: 42 },
      { y: 162, width: 22 },
    ],
    strokeWidth: 5,
  },
};

export const LOGO_COMPACT: LockupGeometry = {
  viewBox: "0 0 560 180",
  strokeWidth: 4.5,
  line: { y: 98, x1: 10, x2: 440 },
  leftDot: { x: 10, y: 98, r: 5 },
  node: { x: 440, y: 98, r: 8 },
  name: {
    text: "PHAZIMA",
    x: 24,
    y: 86,
    size: 78,
    length: 340,
    weight: 700,
  },
  subtitle: {
    text: "ELECTRICAL PROJECTS",
    x: 24,
    y: 164,
    size: 26,
    length: 330,
    weight: 600,
  },
  wires: [
    { from: [440, 98], to: [420, 44], color: "phaseRed", dotRadius: 6 },
    { from: [440, 98], to: [440, 36], color: "phaseYellow", dotRadius: 6 },
    { from: [440, 98], to: [460, 46], color: "phaseBlue", dotRadius: 6 },
  ],
  earth: {
    stemFromY: 106,
    stemToY: 120,
    bars: [
      { y: 120, width: 54 },
      { y: 130, width: 36 },
      { y: 140, width: 18 },
    ],
    strokeWidth: 4,
  },
};

/** Icon-only mark. Coordinates are drawn for a 64x64 artboard. */
export const LOGO_MARK = {
  viewBox: "0 0 64 64",
  strokeWidth: 2.6,
  line: { y: 40, x1: 8, x2: 32 },
  node: { x: 32, y: 40, r: 3.4 },
  wires: [
    { from: [32, 40], to: [18, 16], color: "phaseRed", dotRadius: 2.6 },
    { from: [32, 40], to: [32, 12.5], color: "phaseYellow", dotRadius: 2.6 },
    { from: [32, 40], to: [46, 16], color: "phaseBlue", dotRadius: 2.6 },
  ],
  earth: {
    stemFromY: 43.4,
    stemToY: 47,
    bars: [
      { y: 49.5, width: 16 },
      { y: 53.5, width: 10 },
      { y: 57.5, width: 5 },
    ],
    strokeWidth: 2.6,
  },
} as const;
