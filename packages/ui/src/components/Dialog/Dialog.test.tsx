import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '../Button/Button.js';
import { expectNoA11yViolations } from '../../test/axe.js';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from './Dialog.js';

function Example() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Delete project</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Delete project?</DialogTitle>
        <DialogDescription>This can&apos;t be undone.</DialogDescription>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>
          <Button tone="danger">Delete</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

describe('Dialog', () => {
  it('opens from the trigger with an accessible name and description', async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete project' }));

    const dialog = screen.getByRole('dialog', { name: 'Delete project?' });
    expect(dialog).toHaveAccessibleDescription("This can't be undone.");
  });

  it('moves focus into the dialog when it opens', async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete project' }));
    expect(screen.getByRole('dialog')).toContainElement(document.activeElement as HTMLElement);
  });

  it('closes on Escape and returns focus to the trigger', async () => {
    render(<Example />);
    const trigger = screen.getByRole('button', { name: 'Delete project' });
    await userEvent.click(trigger);
    await userEvent.keyboard('{Escape}');

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('closes from the built-in close button', async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete project' }));
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('can hide the built-in close button', async () => {
    render(
      <Dialog defaultOpen>
        <DialogContent closeLabel={null}>
          <DialogTitle>Title</DialogTitle>
          <DialogDescription>Body</DialogDescription>
        </DialogContent>
      </Dialog>,
    );
    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();
  });

  it('has no accessibility violations when open', async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete project' }));
    await expectNoA11yViolations(screen.getByRole('dialog'));
  });
});
