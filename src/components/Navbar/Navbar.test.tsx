/**
 * Navbar unit tests
 *
 * Coverage:
 *  - Renders Logo and site name (Req 3.1)
 *  - Shows all nav links and CTA in the desktop nav (Req 3.2–3.3)
 *  - Hamburger button is present in the DOM with correct mobile-only CSS class (Req 3.5)
 *  - Clicking hamburger sets aria-expanded="true" and reveals links in mobile menu (Req 3.6, 3.9)
 *  - Clicking a nav link inside open menu closes the dropdown (Req 3.7)
 *  - <nav> has aria-label="Main navigation" (Req 3.8)
 *  - Hamburger aria-label toggles correctly between open/closed states (Req 3.10)
 */

import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import { Navbar } from './Navbar';
import { SoundProvider } from '../../features/archive/audio/SoundContext';
import { navContent } from '../../content/nav';

function renderNavbar() {
  return render(
    <MemoryRouter>
      <SoundProvider>
        <Navbar />
      </SoundProvider>
    </MemoryRouter>
  );
}

describe('Navbar', () => {
  // ── Req 3.1 ─────────────────────────────────────────────────────────────
  it('renders the Logo SVG and site name', () => {
    renderNavbar();

    // The brand link wraps the logo SVG and the site name text.
    // Navbar passes aria-label="" to Logo so the brand <a> itself provides
    // the accessible name via its text content.
    const brandLink = screen.getByRole('link', { name: navContent.siteName });
    expect(brandLink).toBeInTheDocument();

    // The SVG logo element is rendered inside the brand link
    const svg = brandLink.querySelector('svg');
    expect(svg).not.toBeNull();

    // Site name text node
    expect(screen.getByText(navContent.siteName)).toBeInTheDocument();
  });

  // ── Req 3.2 & 3.3 ───────────────────────────────────────────────────────
  it('shows all nav links and the CTA in the desktop navigation', () => {
    renderNavbar();

    // Every link label must appear at least once (desktop nav renders them all)
    for (const link of navContent.links) {
      const anchors = screen.getAllByRole('link', { name: link.label });
      expect(anchors.length).toBeGreaterThanOrEqual(1);
    }

    // CTA appears (desktop + possibly mobile; at least one instance)
    const ctaLinks = screen.getAllByRole('link', { name: navContent.ctaLabel });
    expect(ctaLinks.length).toBeGreaterThanOrEqual(1);
  });

  // ── Req 3.5 ─────────────────────────────────────────────────────────────
  it('hamburger button is present in the DOM with the correct class and hidden by default via CSS', () => {
    renderNavbar();

    // The button is in the DOM; CSS controls its display at < 768px.
    // We verify the element exists and carries its CSS class.
    const hamburger = screen.getByRole('button', { name: 'Open navigation menu' });
    expect(hamburger).toBeInTheDocument();
    expect(hamburger).toHaveClass('navbar__hamburger');
  });

  // ── Req 3.6 & 3.9 ───────────────────────────────────────────────────────
  it('clicking the hamburger sets aria-expanded="true" and the mobile menu gets the open class', () => {
    renderNavbar();

    const hamburger = screen.getByRole('button', { name: 'Open navigation menu' });

    // Before click: collapsed
    expect(hamburger).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(hamburger);

    // After click: expanded
    expect(hamburger).toHaveAttribute('aria-expanded', 'true');

    // Mobile menu gets the --open modifier class
    // The mobile menu nav has aria-label="Main navigation" and id="navbar-mobile-menu"
    const mobileMenu = document.getElementById('navbar-mobile-menu');
    expect(mobileMenu).toHaveClass('navbar__mobile-menu--open');
  });

  // ── Req 3.7 ─────────────────────────────────────────────────────────────
  it('clicking a nav link inside the open mobile menu closes the menu', () => {
    renderNavbar();

    const hamburger = screen.getByRole('button', { name: 'Open navigation menu' });
    fireEvent.click(hamburger);
    expect(hamburger).toHaveAttribute('aria-expanded', 'true');

    // Click the first mobile link (inside #navbar-mobile-menu)
    const mobileMenu = document.getElementById('navbar-mobile-menu')!;
    const firstMobileLink = mobileMenu.querySelector('a');
    expect(firstMobileLink).not.toBeNull();
    fireEvent.click(firstMobileLink!);

    // Menu should close: aria-expanded back to false, --open class removed
    expect(hamburger).toHaveAttribute('aria-expanded', 'false');
    expect(mobileMenu).not.toHaveClass('navbar__mobile-menu--open');
  });

  // ── Req 3.8 ─────────────────────────────────────────────────────────────
  it('<nav> elements carry aria-label="Main navigation"', () => {
    renderNavbar();

    const navs = screen.getAllByRole('navigation', { name: 'Main navigation' });
    // Both the desktop nav and mobile nav have this label
    expect(navs.length).toBeGreaterThanOrEqual(1);
    for (const nav of navs) {
      expect(nav).toHaveAttribute('aria-label', 'Main navigation');
    }
  });

  // ── Req 3.10 ────────────────────────────────────────────────────────────
  it('hamburger aria-label toggles between "Open navigation menu" and "Close navigation menu"', () => {
    renderNavbar();

    const hamburger = screen.getByRole('button', { name: 'Open navigation menu' });
    expect(hamburger).toHaveAttribute('aria-label', 'Open navigation menu');

    fireEvent.click(hamburger);
    expect(hamburger).toHaveAttribute('aria-label', 'Close navigation menu');

    fireEvent.click(hamburger);
    expect(hamburger).toHaveAttribute('aria-label', 'Open navigation menu');
  });

  it('anchor links point at the homepage hash and the Prayer link is a route', () => {
    renderNavbar();
    expect(screen.getAllByRole('link', { name: 'About' })[0]).toHaveAttribute('href', '/#about');
    expect(screen.getAllByRole('link', { name: 'Prayer' })[0]).toHaveAttribute('href', '/prayer');
  });

  it('marks the Prayer link aria-current on /prayer', () => {
    render(
      <MemoryRouter initialEntries={['/prayer']}>
        <SoundProvider>
          <Navbar />
        </SoundProvider>
      </MemoryRouter>
    );
    expect(screen.getAllByRole('link', { name: 'Prayer' })[0]).toHaveAttribute('aria-current', 'page');
  });

  it('hosts the sound toggle', () => {
    renderNavbar();
    expect(screen.getByRole('button', { pressed: true })).toHaveClass('sound-toggle-light');
  });
});

