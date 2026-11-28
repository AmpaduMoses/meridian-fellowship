/**
 * About — The Meridian Fellowship
 *
 * Introduces the church and its senior pastor. Content is loaded from
 * src/content/about.ts so no copy lives in this file.
 *
 * Layout: single-column on mobile, two-column grid (copy | card) at ≥ 768 px.
 *
 * Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 9.3, 9.4, 13.1
 */

import React from 'react';
import { aboutContent } from '../../content/about';
import './About.css';

export function About(): React.ReactElement {
  return (
    <section id="about" className="about" aria-labelledby="about-heading">
      {/* Left column: heading + body copy */}
      <div className="about__copy">
        <h2 id="about-heading" className="about__heading">
          {aboutContent.heading}
        </h2>
        <p className="about__body">{aboutContent.body}</p>
      </div>

      {/* Right column: leadership card */}
      <article className="about__card" aria-label="Leadership">
        <div
          className="about__portrait"
          role="img"
          aria-label={`Portrait placeholder for ${aboutContent.pastorName}`}
        />
        <div className="about__card-text">
          <h3 className="about__pastor-name">{aboutContent.pastorName}</h3>
          <p className="about__pastor-title">{aboutContent.pastorTitle}</p>
          <p className="about__pastor-tagline">{aboutContent.pastorTagline}</p>
        </div>
      </article>
    </section>
  );
}

export default About;
