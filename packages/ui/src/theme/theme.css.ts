import {
  assignVars,
  createGlobalTheme,
  createGlobalThemeContract,
  globalStyle,
} from '@vanilla-extract/css';
import {
  darkColors,
  duration,
  easing,
  fontFamily,
  fontSize,
  fontWeight,
  lightColors,
  lineHeight,
  radii,
  shadow,
  space,
  zIndex,
} from '@chandan-labs/tokens';

const tokens = {
  color: lightColors,
  space,
  radii,
  fontFamily,
  fontSize,
  fontWeight,
  lineHeight,
  shadow,
  duration,
  easing,
  zIndex,
};

/**
 * Stable, human-readable CSS variable names (e.g. `--ui-color-bg-canvas`) so consumers
 * can override tokens from plain CSS without depending on generated hashes.
 */
export const vars = createGlobalThemeContract(tokens, (_value, path) => `ui-${path.join('-')}`);

createGlobalTheme(':root', vars, tokens);

createGlobalTheme('[data-theme="dark"]', vars.color, darkColors);

// Follow the OS preference unless the app has explicitly opted into light mode.
globalStyle(':root:not([data-theme="light"])', {
  '@media': {
    '(prefers-color-scheme: dark)': {
      vars: assignVars(vars.color, darkColors),
    },
  },
});
