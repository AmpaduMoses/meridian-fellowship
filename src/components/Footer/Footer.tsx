import React from 'react';
import { Logo } from '../Logo/Logo';
import { navContent } from '../../content/nav';
import { footerContent } from '../../content/footer';
import { ContactGrid } from './ContactGrid';
import './Footer.css';

export function Footer(): React.ReactElement {
  return (
    <footer className="footer">
      <ContactGrid />
      <div className="footer__inner">
        <div className="footer__brand-col">
          <a href="#hero" className="footer__brand">
            <Logo size={32} aria-hidden="true" />
            <span className="footer__site-name">{navContent.siteName}</span>
          </a>

          <address className="footer__address">
            {footerContent.addressLines.map((line) => (
              <p key={line} className="footer__address-line">
                {line}
              </p>
            ))}
          </address>

          <p className="footer__established label-meta" tabIndex={0}>
            <span className="footer__established-main">{footerContent.established}</span>
            <span className="footer__established-alt" aria-hidden="true">
              {footerContent.establishedAlt}
            </span>
          </p>

          <p className="footer__service-times">{footerContent.serviceTimeSummary}</p>
        </div>

        <div className="footer__disclaimer-col">
          <p className="footer__disclaimer">{footerContent.disclaimer}</p>
        </div>
      </div>

      <div className="footer__bottom">
        <p className="footer__copyright">
          &copy; {new Date().getFullYear()} {navContent.siteName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
