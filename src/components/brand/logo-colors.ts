/**
 * Single source of truth for the Phazima logo colours.
 *
 * These mirror the `--logo-*` custom properties in `globals.css`; if you change
 * one, update the other. `LOGO_EARTH_BROWN` is the one the client is most likely
 * to tweak.
 */

export const LOGO_NAME = {
  light: "#D7263D",
  dark: "#FF5A6E",
} as const;

export const LOGO_LINE = {
  light: "#111111",
  dark: "#FFFFFF",
} as const;

/** Earth symbol stem and three bars. The card reads greyish under studio light; the client confirms brown. */
export const LOGO_EARTH_BROWN = {
  light: "#6B4226",
  dark: "#C99A6B",
} as const;

export const LOGO_PHASE_RED = {
  light: "#D7263D",
  dark: "#FF5A6E",
} as const;

export const LOGO_PHASE_YELLOW = {
  light: "#F5C518",
  dark: "#FFD23F",
} as const;

export const LOGO_PHASE_BLUE = {
  light: "#2F5BEA",
  dark: "#6C8CFF",
} as const;

export type LogoPalette = {
  name: string;
  line: string;
  earth: string;
  phaseRed: string;
  phaseYellow: string;
  phaseBlue: string;
};

export function logoPalette(onDark: boolean): LogoPalette {
  const tone = onDark ? "dark" : "light";
  return {
    name: LOGO_NAME[tone],
    line: LOGO_LINE[tone],
    earth: LOGO_EARTH_BROWN[tone],
    phaseRed: LOGO_PHASE_RED[tone],
    phaseYellow: LOGO_PHASE_YELLOW[tone],
    phaseBlue: LOGO_PHASE_BLUE[tone],
  };
}
