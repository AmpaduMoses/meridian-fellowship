/**
 * Navbar — The Meridian Fellowship
 *
 * Desktop: Logo + site name on the left; anchor links + CTA on the right.
 * Mobile (< 768 px): Logo + site name on the left; hamburger button on the right.
 *   Activating the hamburger reveals a full-width dropdown with the same links and CTA.
 *
 * Requirements: 3.1 – 3.11, 10.1, 10.3, 13.1
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from '../Logo/Logo';
import { navContent } from '../../content/nav';
import './Navbar.css';

export function Navbar(): React.ReactElement {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  function toggleMenu(): void {
    setIsOpen((prev) => !prev);
  }

  function closeMenu(): void {
    setIsOpen(false);
  }

  const hamburgerLabel = isOpen ? 'Close navigation menu' : 'Open navigation menu';

  return (
    <header className="navbar">
      <div className="navbar__inner">
        {/* ── Brand ───────────────────────────────────────── */}
        <a href="#hero" className="navbar__brand" onClick={closeMenu}>
          <Logo size={32} aria-hidden="true" />
          <span className="navbar__site-name">{navContent.siteName}</span>
        </a>

        {/* ── Desktop navigation ──────────────────────────── */}
        <nav aria-label="Main navigation" className="navbar__nav">
          <ul className="navbar__links" role="list">
            {navContent.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="navbar__link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Link to="/join" className="navbar__cta">
            {navContent.ctaLabel}
          </Link>
        </nav>

        {/* ── Hamburger button (mobile only) ──────────────── */}
        <button
          type="button"
          className="navbar__hamburger"
          aria-expanded={isOpen}
          aria-label={hamburgerLabel}
          aria-controls="navbar-mobile-menu"
          onClick={toggleMenu}
        >
          {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {/* ── Mobile dropdown ─────────────────────────────── */}
      <nav
        id="navbar-mobile-menu"
        aria-label="Main navigation"
        className={`navbar__mobile-menu${isOpen ? ' navbar__mobile-menu--open' : ''}`}
        aria-hidden={!isOpen}
      >
        <ul className="navbar__mobile-links" role="list">
          {navContent.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="navbar__mobile-link"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div style={{ padding: '0 var(--section-padding-x, 24px) 24px' }}>
          <Link to="/join" className="navbar__mobile-cta" onClick={closeMenu}>
            {navContent.ctaLabel}
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
