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

import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Lightbox } from '../Lightbox/Lightbox';
import { aboutContent } from '../../content/about';
import { glitchContent } from '../../content/glitch';
import { useGlitch, useGlitchTarget } from '../../features/glitch/glitchCore';
import { glitchTagline } from '../../features/glitch/glitchTagline';
import { BelongingIcon, CommunityIcon, DevotionIcon } from './BeliefIcons';
import './About.css';

const BELIEF_ICONS = {
  belonging: BelongingIcon,
  community: CommunityIcon,
  devotion: DevotionIcon,
} as const;


interface Photo {
  src: string;
  alt: string;
  name: string;
}

export function About(): React.ReactElement {
  const [photo, setPhoto] = useState<Photo | null>(null);
  const { active } = useGlitch();
  const reduceMotion = useReducedMotion() ?? false;
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const bioRef = useRef<HTMLParagraphElement>(null);
  useGlitchTarget('lived-devil', taglineRef);
  useGlitchTarget('aged-flicker', bioRef);
  const bio = `\u201C${aboutContent.pastorBio}\u201D`;
  return (
    <section id="about" className="about" aria-labelledby="about-heading">
      {/* Left column: heading + body copy */}
      <div className="about__copy">
        <h2 id="about-heading" className="about__heading">
          {aboutContent.heading}
        </h2>
        <p className="about__body">{aboutContent.body}</p>

        <h3 className="about__beliefs-heading">{aboutContent.beliefsHeading}</h3>
        <ul className="about__beliefs">
          {aboutContent.beliefs.map((belief) => {
            const Icon = BELIEF_ICONS[belief.icon];
            return (
              <li key={belief.title} className="about__belief">
                <span className="about__belief-icon" aria-hidden="true">
                  <Icon />
                </span>
                <div>
                  <p className="about__belief-title">{belief.title}</p>
                  <p className="about__belief-line">{belief.line}</p>
                </div>
              </li>
            );
          })}
        </ul>

        <figure className="about__welcome">
          <blockquote className="about__welcome-text">{aboutContent.welcomeNote.text}</blockquote>
          <figcaption className="about__welcome-sign">
            <span className="about__welcome-signature">{aboutContent.welcomeNote.signature}</span>
            <span className="about__welcome-role label-caps">{aboutContent.welcomeNote.signatureRole}</span>
          </figcaption>
        </figure>
      </div>

      {/* Right column: leadership card */}
      <article className="about__card" aria-label="Leadership">
        <button
          type="button"
          className="about__photo-btn about__frame about__portrait-wrap"
          aria-label={`${aboutContent.viewPhotoLabel} ${aboutContent.pastorName}`}
          onClick={() => setPhoto({ src: aboutContent.pastorImage, alt: aboutContent.pastorAlt, name: aboutContent.pastorName })}
        >
          <img
            className="about__portrait"
            src={aboutContent.pastorImage}
            alt={aboutContent.pastorAlt}
            loading="lazy"
          />
        </button>
        <div className="about__card-text">
          <h3 className="about__pastor-name">{aboutContent.pastorName}</h3>
          <p className="about__pastor-title label-caps">{aboutContent.pastorTitle}</p>
          <p ref={bioRef} className="about__pastor-bio quote-italic">
            {active === 'aged-flicker' && !reduceMotion ? glitchContent.agedFlicker : bio}
          </p>
          <p ref={taglineRef} className="about__pastor-tagline quote-italic">
            {glitchTagline(aboutContent.pastorTagline, active === 'lived-devil' && !reduceMotion)}
          </p>
        </div>
      </article>

      {/* Ministry team */}
      <section className="about__team" aria-labelledby="team-heading">
        <h3 id="team-heading" className="about__team-heading">
          {aboutContent.teamHeading}
        </h3>
        <ul className="about__team-grid">
          {aboutContent.team.map((member) => (
            <li key={member.name} className="about__member">
              <button
                type="button"
                className="about__photo-btn about__frame about__member-photo"
                aria-label={`${aboutContent.viewPhotoLabel} ${member.name}`}
                onClick={() => setPhoto({ src: member.image, alt: member.alt, name: member.name })}
              >
                <img
                  className="about__member-img"
                  src={member.image}
                  alt={member.alt}
                  loading="lazy"
                />
              </button>
              <div className="about__member-text">
                <p className="about__member-name">{member.name}</p>
                <p className="about__member-role label-caps">{member.role}</p>
                <p className="about__member-bio quote-italic">{`\u201C${member.bio}\u201D`}</p>
                <p className="about__member-since label-meta">{`${aboutContent.servingSinceLabel} ${member.servingSince}`}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      {photo && (
        <Lightbox
          src={photo.src}
          alt={photo.alt}
          caption={photo.name}
          closeLabel={aboutContent.closeLightboxLabel}
          onClose={() => setPhoto(null)}
        />
      )}
    </section>
  );
}

export default About;
