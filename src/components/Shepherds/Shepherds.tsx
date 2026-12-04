/**
 * Shepherds: "Shepherds since 1906" portraits and the "Life at Meridian" strip.
 * Click opens the full image in the existing Lightbox. Copy lives in
 * src/content/shepherdsHome.ts. Reuses the About golden frame styles.
 */

import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Lightbox } from '../Lightbox/Lightbox';
import { glitchContent } from '../../content/glitch';
import { useGlitch, useGlitchTarget } from '../../features/glitch/glitchCore';
import {
  lifePhotos,
  shepherdPortraits,
  shepherdsHomeContent as copy,
} from '../../content/shepherdsHome';
import '../About/About.css';
import './Shepherds.css';

interface Photo {
  src: string;
  alt: string;
  caption: string;
}

export function Shepherds(): React.ReactElement {
  const [photo, setPhoto] = useState<Photo | null>(null);
  const { active } = useGlitch();
  const reduceMotion = useReducedMotion() ?? false;
  const eliasRef = useRef<HTMLButtonElement>(null);
  useGlitchTarget('red-eyes-flash', eliasRef);
  const redEyes = active === 'red-eyes-flash' && !reduceMotion;
  const lastIndex = shepherdPortraits.length - 1;
  return (
    <section id="shepherds" className="shepherds" aria-labelledby="shepherds-heading">
      <div className="shepherds__inner">
        <h2 id="shepherds-heading" className="shepherds__heading">
          {copy.heading}
        </h2>
        <p className="shepherds__intro">{copy.intro}</p>
        <ul className="shepherds__grid">
          {shepherdPortraits.map((s, i) => (
            <li key={s.name} className="shepherds__item">
              <button
                ref={i === lastIndex ? eliasRef : undefined}
                type="button"
                className="about__photo-btn about__frame shepherds__photo"
                aria-label={`${copy.viewPhotoLabel} ${s.name}`}
                onClick={() => setPhoto({ src: s.image, alt: s.alt, caption: `${s.name}, ${s.years}` })}
              >
                <img
                  className="shepherds__img"
                  src={i === lastIndex && redEyes ? glitchContent.redEyes.src : s.image}
                  alt={s.alt}
                  width={s.width}
                  height={s.height}
                  loading="lazy"
                />
              </button>
              <p className="shepherds__name">{s.name}</p>
              <p className="shepherds__years label-meta">{s.years}</p>
            </li>
          ))}
        </ul>

        <h3 className="shepherds__life-heading">{copy.lifeHeading}</h3>
        <ul className="shepherds__life">
          {lifePhotos.map((p) => (
            <li key={p.label} className="shepherds__life-item">
              {p.image ? (
                <button
                  type="button"
                  className="about__photo-btn about__frame shepherds__life-photo"
                  aria-label={`${copy.viewPhotoLabel} ${p.label}`}
                  onClick={() => setPhoto({ src: p.image as string, alt: p.alt, caption: p.caption })}
                >
                  <img
                    className="shepherds__life-img"
                    src={p.image}
                    alt={p.alt}
                    width={p.width}
                    height={p.height}
                    loading="lazy"
                  />
                </button>
              ) : (
                <div
                  className="about__frame shepherds__life-photo shepherds__life-empty"
                  role="img"
                  aria-label={`${copy.emptyFrameLabel} ${p.label}`}
                />
              )}
              <p className="shepherds__life-label label-caps">{p.label}</p>
              <p className="shepherds__caption quote-italic">{p.caption}</p>
            </li>
          ))}
        </ul>
      </div>
      {photo && (
        <Lightbox
          src={photo.src}
          alt={photo.alt}
          caption={photo.caption}
          closeLabel={copy.closeLightboxLabel}
          onClose={() => setPhoto(null)}
        />
      )}
    </section>
  );
}

export default Shepherds;
