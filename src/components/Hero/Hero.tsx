/**
 * Hero — The Meridian Fellowship
 *
 * Full-width landing section with headline, welcome text, scripture quote,
 * a background placeholder panel, and a CTA linking to /join.
 *
 * Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 11.1, 11.2, 11.4, 13.1
 */

import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { heroContent } from '../../content/hero';
import { memberAreaContent as member } from '../../content/memberArea';
import { useMembership } from '../../features/registration/useMembership';
import { glitchContent } from '../../content/glitch';
import { useGlitch, useGlitchTarget } from '../../features/glitch/glitchCore';
import './Hero.css';

export function Hero(): React.ReactElement {
  const prefersReducedMotion = useReducedMotion();
  const { joined, bound, firstName } = useMembership();
  const name = firstName ?? member.fallbackName;
  const { active } = useGlitch();
  const bgRef = useRef<HTMLDivElement>(null);
  useGlitchTarget('congregation-flash', bgRef);
  const flashing = active === 'congregation-flash' && !prefersReducedMotion;

  const motionProps = prefersReducedMotion
    ? { initial: { opacity: 1, y: 0 }, animate: { opacity: 1, y: 0 } }
    : {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6, ease: 'easeOut' as const },
      };

  return (
    <section id="hero" className="hero" aria-labelledby="hero-headline">
      {/* Background placeholder panel */}
      <div className="hero__bg" aria-hidden="true" ref={bgRef} />
      {flashing && (
        <div
          className="hero__bg-dark"
          aria-hidden="true"
          style={{ backgroundImage: `url('${glitchContent.congregationDark.src}')` }}
        />
      )}

      {/* Content */}
      <motion.div className="hero__content" {...motionProps}>
        <h1 id="hero-headline" className="hero__headline">
          {heroContent.headline}
        </h1>

        <p className="hero__welcome">{heroContent.welcomeLine}</p>

        <figure className="hero__scripture">
          <blockquote className="hero__scripture-text quote-italic">
            &ldquo;{heroContent.scriptureText}&rdquo;
          </blockquote>
          <figcaption className="hero__scripture-ref label-caps">
            <cite>— {heroContent.scriptureReference}</cite>
          </figcaption>
        </figure>

        {joined ? (
          <Link to={member.path} className="hero__cta hero__cta--member">
            <span className="hero__cta-main">
              {bound ? member.heroWelcomeBound(name) : member.heroWelcome(name)}
            </span>
            <span className="hero__cta-sub">{bound ? member.heroSubBound : member.heroSub}</span>
          </Link>
        ) : (
          <Link to="/join" className="hero__cta">
            {heroContent.ctaLabel}
          </Link>
        )}
      </motion.div>
    </section>
  );
}

export default Hero;
