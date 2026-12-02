/**
 * Hero â€” The Meridian Fellowship
 *
 * Full-width landing section with headline, welcome text, scripture quote,
 * a background placeholder panel, and a CTA linking to /join.
 *
 * Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 11.1, 11.2, 11.4, 13.1
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { heroContent } from '../../content/hero';
import './Hero.css';

export function Hero(): React.ReactElement {
  const prefersReducedMotion = useReducedMotion();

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
      <div className="hero__bg" aria-hidden="true" />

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
            <cite>â€” {heroContent.scriptureReference}</cite>
          </figcaption>
        </figure>

        <Link to="/join" className="hero__cta">
          {heroContent.ctaLabel}
        </Link>
      </motion.div>
    </section>
  );
}

export default Hero;
