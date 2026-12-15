import { palette } from './primitives.js';

/**
 * Semantic color tokens describe intent ("the background of a danger action"),
 * so themes can swap values without touching component code.
 */
// A type alias rather than an interface so it satisfies index-signature constraints
// in token tooling such as vanilla-extract's theme contracts.
export type ColorTokens = {
  bg: { canvas: string; surface: string; subtle: string; overlay: string };
  fg: { default: string; muted: string; subtle: string; onAccent: string };
  border: { default: string; strong: string; focus: string };
  accent: { solid: string; solidHover: string; solidActive: string; subtle: string; fg: string };
  danger: { solid: string; solidHover: string; subtle: string; fg: string };
  success: { solid: string; subtle: string; fg: string };
};

export const lightColors: ColorTokens = {
  bg: {
    canvas: palette.neutral[0],
    surface: palette.neutral[0],
    subtle: palette.neutral[100],
    overlay: 'rgb(15 23 42 / 0.5)',
  },
  fg: {
    default: palette.neutral[900],
    muted: palette.neutral[600],
    subtle: palette.neutral[500],
    onAccent: palette.neutral[0],
  },
  border: {
    default: palette.neutral[200],
    strong: palette.neutral[400],
    focus: palette.brand[500],
  },
  accent: {
    solid: palette.brand[600],
    solidHover: palette.brand[700],
    solidActive: palette.brand[800],
    subtle: palette.brand[50],
    fg: palette.brand[700],
  },
  danger: {
    solid: palette.red[600],
    solidHover: palette.red[700],
    subtle: palette.red[50],
    fg: palette.red[700],
  },
  success: {
    solid: palette.green[600],
    subtle: palette.green[50],
    fg: palette.green[700],
  },
};

export const darkColors: ColorTokens = {
  bg: {
    canvas: palette.neutral[950],
    surface: palette.neutral[900],
    subtle: palette.neutral[800],
    overlay: 'rgb(2 6 23 / 0.7)',
  },
  fg: {
    default: palette.neutral[50],
    muted: palette.neutral[300],
    subtle: palette.neutral[400],
    onAccent: palette.neutral[0],
  },
  border: {
    default: palette.neutral[700],
    strong: palette.neutral[500],
    focus: palette.brand[400],
  },
  accent: {
    solid: palette.brand[600],
    solidHover: palette.brand[500],
    solidActive: palette.brand[400],
    subtle: palette.brand[900],
    fg: palette.brand[300],
  },
  danger: {
    solid: palette.red[600],
    solidHover: palette.red[700],
    subtle: palette.red[900],
    fg: palette.red[300],
  },
  success: {
    solid: palette.green[600],
    subtle: palette.green[900],
    fg: palette.green[300],
  },
};
