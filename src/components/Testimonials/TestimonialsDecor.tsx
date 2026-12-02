/**
 * Static, decorative Gothic SVG pieces for the Testimonials section.
 * All aria-hidden; gold (#B8954A) is used for decoration only.
 */

import React from 'react';

const GOLD = '#B8954A';

/** Pointed-arch hairline for the top of a card. */
export function ArchTop(): React.ReactElement {
  return (
    <svg
      className="testimonials__arch"
      viewBox="0 0 100 24"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4 24 L4 18 Q4 14 50 2 Q96 14 96 18 L96 24"
        fill="none"
        stroke={GOLD}
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M10 24 L10 19 Q10 16 50 6.5 Q90 16 90 19 L90 24"
        fill="none"
        stroke={GOLD}
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
        opacity="0.5"
      />
    </svg>
  );
}

/** Large rose window used as a faint section watermark. */
export function RoseWindow(): React.ReactElement {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg
      className="testimonials__rose"
      viewBox="-100 -100 200 200"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke={GOLD} strokeWidth="1.2">
        <circle r="96" />
        <circle r="88" />
        <circle r="30" />
        <circle r="12" />
        {petals.map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <line x1="0" y1="12" x2="0" y2="88" />
            <path d="M0 30 Q-16 52 0 74 Q16 52 0 30 Z" />
            <circle cx="0" cy="81" r="6" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Thin Gothic tracery divider: a row of small pointed arches with a centre quatrefoil. */
export function TraceryDivider({ position }: { position: 'top' | 'bottom' }): React.ReactElement {
  const arches = Array.from({ length: 24 }, (_, i) => i * 50);
  return (
    <svg
      className={`testimonials__tracery testimonials__tracery--${position}`}
      viewBox="0 0 1200 20"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke={GOLD} strokeWidth="1" vectorEffect="non-scaling-stroke">
        <line x1="0" y1="19.5" x2="1200" y2="19.5" />
        {arches.map((x) => (
          <path key={x} d={`M${x} 19.5 Q${x} 8 ${x + 25} 2 Q${x + 50} 8 ${x + 50} 19.5`} />
        ))}
      </g>
    </svg>
  );
}
