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
                <span
                  className="testimonials__seat-name"
                  aria-hidden="true"
                  // Shrink longer names so they always fit on the little card.
                  style={{ fontSize: `${Math.max(8, Math.min(15, 40 / (boundName.length * 0.45)))}px` }}
                >
                  {boundName}
                </span>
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
