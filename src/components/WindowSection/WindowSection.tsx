/**
 * WindowSection: the church's six-panel window. Click opens the full image
 * in the existing Lightbox. Copy lives in src/content/window.ts.
 */

import React, { useState } from 'react';
import { Lightbox } from '../Lightbox/Lightbox';
import { windowContent } from '../../content/window';
import './WindowSection.css';

export function WindowSection(): React.ReactElement {
  const [open, setOpen] = useState(false);
  return (
    <section id="window" className="window-section" aria-labelledby="window-heading">
      <div className="window-section__inner">
        <div className="window-section__text">
          <p className="label-caps window-section__label">{windowContent.label}</p>
          <h2 id="window-heading" className="window-section__heading">
            {windowContent.heading}
          </h2>
          <p className="quote-italic window-section__intro">{windowContent.intro}</p>
        </div>
        <button
          type="button"
          className="about__photo-btn about__frame window-section__btn"
          aria-label={`${windowContent.viewPhotoLabel} ${windowContent.caption}`}
          onClick={() => setOpen(true)}
        >
          <img
            className="window-section__img"
            src={windowContent.image}
            alt={windowContent.alt}
            width={2400}
            height={654}
            loading="lazy"
          />
        </button>
      </div>
      {open && (
        <Lightbox
          src={windowContent.image}
          alt={windowContent.alt}
          caption={windowContent.caption}
          closeLabel={windowContent.closeLightboxLabel}
          onClose={() => setOpen(false)}
        />
      )}
    </section>
  );
}

export default WindowSection;
