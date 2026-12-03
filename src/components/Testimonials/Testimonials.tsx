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
import { isBound, readFirstName } from '../../features/registration/storage';
import { ArchTop, RoseWindow, TraceryDivider } from './TestimonialsDecor';
import './Testimonials.css';

export function Testimonials(): React.ReactElement {
  const [photo, setPhoto] = useState<TestimonialItem | null>(null);
  // Bound ending: a new first card for the player, "member since tonight".
  const [boundName] = useState<string | undefined>(() => (isBound() ? readFirstName() : undefined));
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
                className="testimonials__photo-btn testimonials__photo-empty"
                role="img"
                aria-label={boundContent.testimonialPhotoLabel}
              />
              <blockquote className="testimonials__quote">
                <p className="testimonials__quote-text quote-italic">"{boundContent.testimonialQuote}"</p>
                <footer className="testimonials__attribution">
                  <cite className="label-caps">
                    {fillTemplate(boundContent.testimonialAttribution, { firstName: boundName })}
                  </cite>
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
