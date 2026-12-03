import React from 'react';

/** A single static candle on a dark ground. Inline SVG, no animation. */
export function VigilCandle(): React.ReactElement {
  return (
    <svg
      className="event-card__candle"
      viewBox="0 0 160 120"
      role="img"
      aria-label="A single candle burning in the dark"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="160" height="120" fill="#0B0708" />
      <ellipse cx="80" cy="58" rx="22" ry="30" fill="#B8954A" opacity="0.14" />
      <path d="M80 36 C 88 48 90 56 80 64 C 70 56 72 48 80 36 Z" fill="#D9B45F" />
      <path d="M80 48 C 84 54 84 58 80 62 C 76 58 76 54 80 48 Z" fill="#F8F5EE" />
      <line x1="80" y1="64" x2="80" y2="70" stroke="#2B2B2B" strokeWidth="1.5" />
      <rect x="70" y="70" width="20" height="36" fill="#E8E0D0" />
      <rect x="62" y="106" width="36" height="4" rx="1" fill="#6E5A2E" />
    </svg>
  );
}

export default VigilCandle;
