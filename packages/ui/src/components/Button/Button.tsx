import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx.js';
import { spinner } from '../../utils/styles.css.js';
import * as styles from './Button.css.js';

// Declared explicitly (not derived from the recipe) so the published types don't depend on
// vanilla-extract. Passing these to `styles.button()` below keeps the two in sync.
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual emphasis. Use one `solid` button per view for the primary action. */
  variant?: 'solid' | 'outline' | 'ghost';
  /** Use `danger` for destructive actions. */
  tone?: 'accent' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  /**
   * Shows a spinner and blocks interaction while keeping the button's width and accessible
   * name stable. The button stays focusable and exposes `aria-busy`.
   */
  loading?: boolean;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant,
    tone,
    size,
    fullWidth,
    loading = false,
    startIcon,
    endIcon,
    disabled,
    type = 'button',
    className,
    children,
    onClick,
    ...rest
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx(styles.button({ variant, tone, size, fullWidth }), className)}
      disabled={disabled}
      // Keep the button focusable while loading so focus isn't lost mid-interaction.
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      onClick={loading ? undefined : onClick}
      {...rest}
    >
      <span className={styles.label}>
        {startIcon}
        {children}
        {endIcon}
      </span>
      {loading && (
        <span className={styles.loader} aria-hidden="true">
          <span className={spinner} />
        </span>
      )}
    </button>
  );
});
