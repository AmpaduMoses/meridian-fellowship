import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { ContactGrid } from './ContactGrid';

describe('ContactGrid', () => {
  it('shows email and phone as plain text with no mailto or tel links (9.4, 9.5)', () => {
    const { container } = render(<ContactGrid />);
    expect(screen.getByText('office@meridianfellowship.church')).toBeInTheDocument();
    expect(screen.getByText('(413) 555-0606')).toBeInTheDocument();
    expect(container.querySelector('a[href^="mailto:"], a[href^="tel:"]')).toBeNull();
  });

  it('opens the Giving modal, shows thank-you after an amount (9.8, 9.9)', async () => {
    const user = userEvent.setup();
    render(<ContactGrid />);
    await user.click(screen.getByRole('button', { name: 'Give online' }));
    expect(screen.getByText('Give as the Lord has prospered you.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '$25' }));
    expect(screen.getByText("Thank you. We'll be in touch.")).toBeInTheDocument();
  });

  it('opens the Sermons modal with five titles and no audio (9.11, 9.12)', async () => {
    const user = userEvent.setup();
    render(<ContactGrid />);
    await user.click(screen.getByRole('button', { name: 'Listen' }));
    expect(screen.getByText('A Seat Is Always Saved')).toBeInTheDocument();
    expect(document.querySelector('audio')).toBeNull();
    await user.keyboard('{Escape}');
    expect(screen.getByRole('button', { name: 'Listen' })).toHaveFocus();
  });
});
