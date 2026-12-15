import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expectNoA11yViolations } from '../../test/axe.js';
import { TextField } from './TextField.js';

describe('TextField', () => {
  it('associates the label with the input', () => {
    render(<TextField label="Email" />);
    expect(screen.getByRole('textbox', { name: 'Email' })).toBeInTheDocument();
  });

  it('uses the provided id when given', () => {
    render(<TextField label="Email" id="email" />);
    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAttribute('id', 'email');
  });

  it('links the description to the input', () => {
    render(<TextField label="Email" description="We never share it." />);
    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAccessibleDescription(
      'We never share it.',
    );
  });

  it('marks the input invalid and announces the error instead of the description', () => {
    render(<TextField label="Email" description="We never share it." error="Email is required" />);
    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(input).toBeInvalid();
    expect(input).toHaveAccessibleDescription('Email is required');
    expect(screen.getByRole('alert')).toHaveTextContent('Email is required');
    expect(screen.queryByText('We never share it.')).not.toBeInTheDocument();
  });

  it('keeps a consumer-provided aria-describedby', () => {
    render(
      <>
        <p id="hint">Use your work email.</p>
        <TextField label="Email" description="We never share it." aria-describedby="hint" />
      </>,
    );
    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAccessibleDescription(
      'Use your work email. We never share it.',
    );
  });

  it('accepts typing', async () => {
    render(<TextField label="Name" />);
    const input = screen.getByRole('textbox', { name: 'Name' });
    await userEvent.type(input, 'Ada');
    expect(input).toHaveValue('Ada');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <>
        <TextField label="Name" required />
        <TextField label="Email" error="Email is required" />
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
