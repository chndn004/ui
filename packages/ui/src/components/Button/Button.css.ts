import { createVar, style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';
import { vars } from '../../theme/theme.css.js';
import { focusRing } from '../../utils/styles.css.js';

// Each tone fills these in; each variant decides how to use them.
const toneSolid = createVar();
const toneSolidHover = createVar();
const toneSubtle = createVar();
const toneFg = createVar();

export const button = recipe({
  base: [
    focusRing,
    {
      position: 'relative',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: vars.space[2],
      border: '1px solid transparent',
      borderRadius: vars.radii.md,
      fontFamily: vars.fontFamily.sans,
      fontWeight: vars.fontWeight.medium,
      lineHeight: vars.lineHeight.tight,
      whiteSpace: 'nowrap',
      cursor: 'pointer',
      userSelect: 'none',
      transition: `background-color ${vars.duration.fast} ${vars.easing.standard}, border-color ${vars.duration.fast} ${vars.easing.standard}`,
      selectors: {
        '&:disabled, &[aria-disabled="true"]': {
          opacity: 0.5,
          cursor: 'not-allowed',
        },
      },
    },
  ],

  variants: {
    variant: {
      solid: {
        backgroundColor: toneSolid,
        color: vars.color.fg.onAccent,
        selectors: {
          '&:hover:not(:disabled)': { backgroundColor: toneSolidHover },
        },
      },
      outline: {
        backgroundColor: 'transparent',
        borderColor: toneSolid,
        color: toneFg,
        selectors: {
          '&:hover:not(:disabled)': { backgroundColor: toneSubtle },
        },
      },
      ghost: {
        backgroundColor: 'transparent',
        color: toneFg,
        selectors: {
          '&:hover:not(:disabled)': { backgroundColor: toneSubtle },
        },
      },
    },
    tone: {
      accent: {
        vars: {
          [toneSolid]: vars.color.accent.solid,
          [toneSolidHover]: vars.color.accent.solidHover,
          [toneSubtle]: vars.color.accent.subtle,
          [toneFg]: vars.color.accent.fg,
        },
      },
      danger: {
        vars: {
          [toneSolid]: vars.color.danger.solid,
          [toneSolidHover]: vars.color.danger.solidHover,
          [toneSubtle]: vars.color.danger.subtle,
          [toneFg]: vars.color.danger.fg,
        },
      },
    },
    size: {
      sm: { height: '2rem', paddingInline: vars.space[3], fontSize: vars.fontSize.sm },
      md: { height: '2.5rem', paddingInline: vars.space[4], fontSize: vars.fontSize.sm },
      lg: { height: '3rem', paddingInline: vars.space[6], fontSize: vars.fontSize.md },
    },
    fullWidth: {
      true: { width: '100%' },
    },
  },

  defaultVariants: {
    variant: 'solid',
    tone: 'accent',
    size: 'md',
  },
});

export const label = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.space[2],
  selectors: {
    // opacity rather than visibility, so the label stays the button's accessible name.
    '[aria-busy="true"] > &': { opacity: 0 },
  },
});

export const loader = style({
  position: 'absolute',
  inset: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});
