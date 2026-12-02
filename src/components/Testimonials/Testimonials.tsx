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

import React from 'react';
import { testimonials, type TestimonialItem } from '../../content/testimonials';
import './Testimonials.css';

export function Testimonials(): React.ReactElement {
  return (
    <section id="testimonials" className="testimonials" aria-labelledby="testimonials-heading">
      <div className="testimonials__inner">
        <h2 id="testimonials-heading" className="testimonials__heading">
          What Our Members Say
        </h2>

        <ul className="testimonials__grid" role="list">
          {testimonials.map((item: TestimonialItem, index: number) => (
            <li key={index} className="testimonials__card">
              <blockquote className="testimonials__quote">
                <p className="testimonials__quote-text quote-italic">"{item.quote}"</p>
                <footer className="testimonials__attribution">
                  <cite className="label-caps">{item.attribution}</cite>
                </footer>
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Testimonials;
