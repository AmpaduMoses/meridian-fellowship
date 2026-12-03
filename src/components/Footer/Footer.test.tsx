import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Footer } from './Footer';

describe('Footer', () => {
  it('renders a <footer> semantic element (Req 8.4)', () => {
    render(<Footer />);
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('contains the fiction disclaimer text (Req 8.3)', () => {
    render(<Footer />);
    expect(
      screen.getByText(
        'The Meridian Fellowship is a fictional organisation created for creative purposes. No real church, person, or event is represented.',
      ),
    ).toBeInTheDocument();
  });

  it('shows the new address and Est. 1906, without the old address (Req 3)', () => {
    render(<Footer />);
    // Appears in the Contact_Grid "Find Us" column and in the footer address.
    expect(screen.getAllByText('Church Street, Ashford Cross, Massachusetts')).toHaveLength(2);
    expect(screen.getByText('Est. 1906')).toBeInTheDocument();
    expect(screen.queryByText(/14 Meridian Lane|AC1 4PM/)).toBeNull();
  });

  it('renders the site name "The Meridian Fellowship" (Req 8.5)', () => {
    render(<Footer />);
    // The site name appears at least once (brand link + copyright line).
    const matches = screen.getAllByText(/The Meridian Fellowship/);
    expect(matches.length).toBeGreaterThan(0);
  });

  it('renders the Logo SVG alongside the site name (Req 8.5)', () => {
    render(<Footer />);
    // Footer.tsx passes aria-hidden="true" to Logo so the SVG is decorative
    // (role and aria-label are omitted). The brand link is labelled by the
    // visible site-name span. Assert the SVG is present inside that link.
    const brandLink = screen.getByRole('link', { name: /The Meridian Fellowship/ });
    expect(brandLink).toBeInTheDocument();
    expect(brandLink.querySelector('svg')).not.toBeNull();
  });
});
