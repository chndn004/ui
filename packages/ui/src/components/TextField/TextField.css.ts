import { style } from '@vanilla-extract/css';
import { vars } from '../../theme/theme.css.js';

export const root = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space[1],
  fontFamily: vars.fontFamily.sans,
});

export const label = style({
  fontSize: vars.fontSize.sm,
  fontWeight: vars.fontWeight.medium,
  color: vars.color.fg.default,
});

export const required = style({
  marginInlineStart: vars.space[1],
  color: vars.color.danger.fg,
});

export const input = style({
  height: '2.5rem',
  paddingInline: vars.space[3],
  fontFamily: 'inherit',
  fontSize: vars.fontSize.sm,
  color: vars.color.fg.default,
  backgroundColor: vars.color.bg.surface,
  border: `1px solid ${vars.color.border.strong}`,
  borderRadius: vars.radii.md,
  transition: `border-color ${vars.duration.fast} ${vars.easing.standard}`,
  '::placeholder': {
    color: vars.color.fg.subtle,
  },
  selectors: {
    '&:hover:not(:disabled)': {
      borderColor: vars.color.fg.muted,
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.color.border.focus}`,
      outlineOffset: '-1px',
      borderColor: vars.color.border.focus,
    },
    '&[aria-invalid="true"]': {
      borderColor: vars.color.danger.solid,
    },
    '&:disabled': {
      opacity: 0.5,
      cursor: 'not-allowed',
    },
  },
});

export const description = style({
  fontSize: vars.fontSize.xs,
  color: vars.color.fg.muted,
});

export const error = style({
  fontSize: vars.fontSize.xs,
  color: vars.color.danger.fg,
});
