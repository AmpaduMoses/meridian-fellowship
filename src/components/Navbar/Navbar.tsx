/**
 * Navbar — The Meridian Fellowship
 *
 * Desktop: Logo + site name on the left; anchor links + CTA on the right.
 * Mobile (< 768 px): Logo + site name on the left; hamburger button on the right.
 *   Activating the hamburger reveals a full-width dropdown with the same links and CTA.
 *
 * Requirements: 3.1 – 3.11, 10.1, 10.3, 13.1
 */

import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Link, NavLink as RouterNavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from '../Logo/Logo';
import { useGlitch, useGlitchOverlay, useGlitchTarget } from '../../features/glitch/glitchCore';
import { glitchContent } from '../../content/glitch';
import { SoundToggleLight } from '../SoundToggleLight/SoundToggleLight';
import { FullscreenToggle } from '../FullscreenToggle/FullscreenToggle';
import { navContent } from '../../content/nav';
import { memberAreaContent } from '../../content/memberArea';
import { useMembership } from '../../features/registration/useMembership';
import type { NavLink } from '../../content/nav';
import './Navbar.css';

/** One nav item. Anchors always point at the homepage, so they work from any page. */
function NavItem({
  link,
  className,
  onClick,
}: {
  link: NavLink;
  className: string;
  onClick?: () => void;
}): React.ReactElement {
  if (link.kind === 'route') {
    return (
      <RouterNavLink
        to={link.href}
        className={({ isActive }) => (isActive ? `${className} ${className}--active` : className)}
        onClick={onClick}
      >
        {link.label}
      </RouterNavLink>
    );
  }
  return (
    <Link to={{ pathname: '/', hash: link.href }} className={className} onClick={onClick}>
      {link.label}
    </Link>
  );
}

/** Scroll to a homepage section once it exists (it may still be rendering after navigation). */
function scrollToHash(hash: string): void {
  const id = hash.replace(/^#/, '');
  if (!id) return;
  let tries = 0;
  const attempt = () => {
    const el = document.getElementById(id);
    if (el) {
      const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    } else if (tries++ < 20) {
      window.setTimeout(attempt, 50);
    }
  };
  attempt();
}

export function Navbar(): React.ReactElement {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const location = useLocation();
  // Members see their area instead of the sign-up button.
  const { joined } = useMembership();
  const ctaTo = joined ? memberAreaContent.path : '/join';
  const ctaLabel = joined ? memberAreaContent.navLabel : navContent.ctaLabel;
  useGlitchOverlay(isOpen);
  const { active, logoFlipped } = useGlitch();
  const reduceMotion = useReducedMotion() ?? false;
  const linksRef = useRef<HTMLUListElement>(null);
  const logoRef = useRef<HTMLSpanElement>(null);
  useGlitchTarget('nav-flash', linksRef);
  useGlitchTarget('logo-flip', logoRef);
  const navFlashing = active === 'nav-flash' && !reduceMotion;
  const flipLogo = logoFlipped && !reduceMotion;

  // Arriving on the homepage with a section hash (e.g. from /join or /prayer): scroll to it.
  useEffect(() => {
    if (location.pathname === '/' && location.hash) scrollToHash(location.hash);
  }, [location.pathname, location.hash, location.key]);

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
        <Link to="/#hero" className="navbar__brand" onClick={closeMenu}>
          <span ref={logoRef} className="navbar__logo-wrap">
            <Logo size={32} inverted={flipLogo} aria-hidden="true" />
          </span>
          <span className="navbar__site-name">{navContent.siteName}</span>
        </Link>

        {/* ── Desktop navigation ──────────────────────────── */}
        <nav aria-label="Main navigation" className="navbar__nav">
          <ul
            ref={linksRef}
            className={`navbar__links${navFlashing ? ' navbar__links--glitch' : ''}`}
            role="list"
            data-glitch={navFlashing ? glitchContent.navFlash : undefined}
          >
            {navContent.links.map((link) => (
              <li key={link.href}>
                <NavItem link={link} className="navbar__link" />
              </li>
            ))}
          </ul>
          <Link to={ctaTo} className="navbar__cta">
            {ctaLabel}
          </Link>
        </nav>

        <SoundToggleLight />
        <FullscreenToggle />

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
              <NavItem link={link} className="navbar__mobile-link" onClick={closeMenu} />
            </li>
          ))}
        </ul>
        <div style={{ padding: '0 var(--section-padding-x, 24px) 24px' }}>
          <Link to={ctaTo} className="navbar__mobile-cta" onClick={closeMenu}>
            {ctaLabel}
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
