import * as RadixDialog from '@radix-ui/react-dialog';
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
  type HTMLAttributes,
} from 'react';
import { cx } from '../../utils/cx.js';
import * as styles from './Dialog.css.js';

/**
 * Focus trapping, scroll locking, Escape-to-close and focus restoration come from Radix.
 * This layer adds styling and a consistent API.
 */
export const Dialog = RadixDialog.Root;
export const DialogTrigger = RadixDialog.Trigger;
export const DialogClose = RadixDialog.Close;

export interface DialogContentProps extends ComponentPropsWithoutRef<typeof RadixDialog.Content> {
  /** Accessible label for the close button. Set to `null` to hide the button. */
  closeLabel?: string | null;
}

export const DialogContent = forwardRef<
  ComponentRef<typeof RadixDialog.Content>,
  DialogContentProps
>(function DialogContent({ className, children, closeLabel = 'Close', ...rest }, ref) {
  return (
    <RadixDialog.Portal>
      <RadixDialog.Overlay className={styles.overlay} />
      <RadixDialog.Content ref={ref} className={cx(styles.content, className)} {...rest}>
        {children}
        {closeLabel !== null && (
          <RadixDialog.Close className={styles.close} aria-label={closeLabel}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M4 4l8 8M12 4l-8 8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </RadixDialog.Close>
        )}
      </RadixDialog.Content>
    </RadixDialog.Portal>
  );
});

export const DialogTitle = forwardRef<
  ComponentRef<typeof RadixDialog.Title>,
  ComponentPropsWithoutRef<typeof RadixDialog.Title>
>(function DialogTitle({ className, ...rest }, ref) {
  return <RadixDialog.Title ref={ref} className={cx(styles.title, className)} {...rest} />;
});

export const DialogDescription = forwardRef<
  ComponentRef<typeof RadixDialog.Description>,
  ComponentPropsWithoutRef<typeof RadixDialog.Description>
>(function DialogDescription({ className, ...rest }, ref) {
  return (
    <RadixDialog.Description ref={ref} className={cx(styles.description, className)} {...rest} />
  );
});

export function DialogFooter({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx(styles.footer, className)} {...rest} />;
}
