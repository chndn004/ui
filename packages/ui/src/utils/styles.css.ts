import { keyframes, style } from '@vanilla-extract/css';
import { vars } from '../theme/theme.css.js';

export const focusRing = style({
  ':focus-visible': {
    outline: `2px solid ${vars.color.border.focus}`,
    outlineOffset: '2px',
  },
});

export const visuallyHidden = style({
  position: 'absolute',
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
});

const spin = keyframes({
  to: { transform: 'rotate(360deg)' },
});

export const spinner = style({
  display: 'inline-block',
  width: '1em',
  height: '1em',
  border: '2px solid currentColor',
  borderRightColor: 'transparent',
  borderRadius: vars.radii.full,
  animation: `${spin} 0.6s linear infinite`,
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      animationDuration: '1.5s',
    },
  },
});
