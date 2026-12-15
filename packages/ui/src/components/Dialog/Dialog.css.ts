import { keyframes, style } from '@vanilla-extract/css';
import { vars } from '../../theme/theme.css.js';
import { focusRing } from '../../utils/styles.css.js';

const fadeIn = keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
});

const scaleIn = keyframes({
  from: { opacity: 0, transform: 'translate(-50%, -48%) scale(0.96)' },
  to: { opacity: 1, transform: 'translate(-50%, -50%) scale(1)' },
});

const reducedMotion = {
  '(prefers-reduced-motion: reduce)': { animation: 'none' },
};

export const overlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: vars.zIndex.overlay,
  backgroundColor: vars.color.bg.overlay,
  animation: `${fadeIn} ${vars.duration.normal} ${vars.easing.standard}`,
  '@media': reducedMotion,
});

export const content = style({
  position: 'fixed',
  top: '50%',
  left: '50%',
  zIndex: vars.zIndex.modal,
  transform: 'translate(-50%, -50%)',
  width: 'min(32rem, calc(100vw - 2rem))',
  maxHeight: 'calc(100vh - 4rem)',
  overflowY: 'auto',
  padding: vars.space[6],
  fontFamily: vars.fontFamily.sans,
  color: vars.color.fg.default,
  backgroundColor: vars.color.bg.surface,
  border: `1px solid ${vars.color.border.default}`,
  borderRadius: vars.radii.xl,
  boxShadow: vars.shadow.lg,
  animation: `${scaleIn} ${vars.duration.normal} ${vars.easing.standard}`,
  '@media': reducedMotion,
  ':focus': { outline: 'none' },
});

export const title = style({
  margin: 0,
  fontSize: vars.fontSize.lg,
  fontWeight: vars.fontWeight.semibold,
  lineHeight: vars.lineHeight.tight,
});

export const description = style({
  marginTop: vars.space[2],
  marginBottom: 0,
  fontSize: vars.fontSize.sm,
  lineHeight: vars.lineHeight.normal,
  color: vars.color.fg.muted,
});

export const close = style([
  focusRing,
  {
    position: 'absolute',
    top: vars.space[3],
    right: vars.space[3],
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '2rem',
    height: '2rem',
    padding: 0,
    border: 'none',
    borderRadius: vars.radii.md,
    color: vars.color.fg.muted,
    backgroundColor: 'transparent',
    cursor: 'pointer',
    ':hover': {
      backgroundColor: vars.color.bg.subtle,
      color: vars.color.fg.default,
    },
  },
]);

export const footer = style({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: vars.space[3],
  marginTop: vars.space[6],
});
