/**
 * Testimonials — The Meridian Fellowship
 *
 * Displays member testimonials in a responsive card grid.
 * Content is loaded from src/content/testimonials.ts.
 *
 * Layout: single-column on mobile, three-column grid at ≥ 768 px.
 *
 * Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 9.3, 9.5, 13.1
 */

import React, { useState } from 'react';
import { Lightbox } from '../Lightbox/Lightbox';
import { testimonials, testimonialsContent, type TestimonialItem } from '../../content/testimonials';
import { boundContent, fillTemplate } from '../../content/signup';
import { isBound, readFirstName, readFullName } from '../../features/registration/storage';

/** "Grace Adjei" becomes "Grace A."; a single name stays as it is. */
function memberName(fullName: string | undefined, firstName: string): string {
  const parts = (fullName ?? '').trim().split(/\s+/).filter(Boolean);
  if (parts.length < 2) return firstName;
  const last = parts[parts.length - 1];
  return `${firstName} ${last.charAt(0).toUpperCase()}.`;
}
import { ArchTop, RoseWindow, TraceryDivider } from './TestimonialsDecor';
import './Testimonials.css';

/** Width (px) of the white place card inside the 96px photo, and the font size limits. */
const SEAT_CARD_WIDTH = 38;
const SEAT_MAX_FONT = 15;
const SEAT_MIN_FONT = 10;

/**
 * The player's name handwritten on the place card, measured with the script
 * font: long names shrink to fit the card, and a name too
 * long even at the smallest readable size becomes its initial ("C.").
 */
function fitSeatName(name: string): { text: string; size: number } {
  const ctx = typeof document !== 'undefined' ? document.createElement('canvas').getContext('2d') : null;
  if (!ctx) return { text: name, size: name.length > 8 ? SEAT_MIN_FONT : SEAT_MAX_FONT };
  ctx.font = `${SEAT_MAX_FONT}px "Pinyon Script", "Petit Formal Script", cursive`;
  const width = ctx.measureText(name).width || 1;
  const size = Math.min(SEAT_MAX_FONT, (SEAT_MAX_FONT * SEAT_CARD_WIDTH) / width);
  return size >= SEAT_MIN_FONT ? { text: name, size } : { text: `${name.charAt(0).toUpperCase()}.`, size: SEAT_MAX_FONT };
}

function SeatName({ name }: { name: string }): React.ReactElement {
  // Measure again once the handwriting font has loaded, since fallback fonts are a different width.
  const [fontsReady, setFontsReady] = useState(false);
  React.useEffect(() => {
    let cancelled = false;
    document.fonts?.ready
      .then(() => {
        if (!cancelled) setFontsReady(true);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);
  const fit = React.useMemo(() => fitSeatName(name), [name, fontsReady]);

  return (
    <span className="testimonials__seat-name" aria-hidden="true" style={{ fontSize: `${fit.size}px` }}>
      {fit.text}
    </span>
  );
}

export function Testimonials(): React.ReactElement {
  const [photo, setPhoto] = useState<TestimonialItem | null>(null);
  // Bound ending: a new first card for the player, "member since tonight".
  const [boundName] = useState<string | undefined>(() => (isBound() ? readFirstName() : undefined));
  const [boundByline] = useState<string | undefined>(() =>
    boundName ? memberName(readFullName(), boundName) : undefined,
  );
  return (
    <section id="testimonials" className="testimonials" aria-labelledby="testimonials-heading">
      <TraceryDivider position="top" />
      <RoseWindow />
      <div className="testimonials__inner">
        <h2 id="testimonials-heading" className="testimonials__heading">
          What Our Members Say
        </h2>

        <ul className="testimonials__grid" role="list">
          {boundName ? (
            <li className="testimonials__card testimonials__card--bound">
              <ArchTop />
              <div
                className="testimonials__photo-btn testimonials__seat"
                role="img"
                aria-label={fillTemplate(boundContent.testimonialPhotoAlt, { firstName: boundName })}
              >
                <img className="testimonials__photo" src={boundContent.testimonialPhoto} alt="" width={480} height={480} />
                <SeatName name={boundName} />
              </div>
              <blockquote className="testimonials__quote">
                <p className="testimonials__quote-text quote-italic">"{boundContent.testimonialQuote}"</p>
                <footer className="testimonials__attribution">
                  <cite className="label-caps">{boundByline}</cite>
                  <p className="testimonials__detail">
                    {boundContent.testimonialDetail} · {testimonialsContent.memberSinceLabel} tonight
                  </p>
                </footer>
              </blockquote>
            </li>
          ) : null}
          {testimonials.map((item: TestimonialItem, index: number) => (
            <li key={index} className="testimonials__card">
              <ArchTop />
              <button
                type="button"
                className="testimonials__photo-btn"
                aria-label={`${testimonialsContent.viewPhotoLabel} ${item.attribution}`}
                onClick={() => setPhoto(item)}
              >
                <img
                  className="testimonials__photo"
                  src={item.image}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                />
              </button>
              <blockquote className="testimonials__quote">
                <p className="testimonials__quote-text quote-italic">"{item.quote}"</p>
                <footer className="testimonials__attribution">
                  <cite className="label-caps">{item.attribution}</cite>
                  <p className="testimonials__detail">
                    {item.detail} · {testimonialsContent.memberSinceLabel} {item.memberSince}
                  </p>
                </footer>
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
      <TraceryDivider position="bottom" />
      {photo && (
        <Lightbox
          src={photo.image}
          alt={photo.alt}
          caption={photo.attribution}
          closeLabel={testimonialsContent.closeLightboxLabel}
          onClose={() => setPhoto(null)}
        />
      )}
    </section>
  );
}

export default Testimonials;
