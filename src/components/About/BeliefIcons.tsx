/**
 * Hand-drawn line symbols for "What we believe", drawn in currentColor (gold).
 * Belonging: hands stacked in the middle. Community: people arm in arm.
 * Devotion: an open hand lifting a heart.
 */
import type { ReactElement } from 'react';

const svgProps = {
  className: 'about__belief-svg',
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false,
};

/** One hand reaching up to the centre; rotated to make the stack. */
const HAND =
  'M19 46 L19 33 C17.5 31 17 28 17 25 C17 20.5 19.8 17.5 24 17.5 C28.2 17.5 31 20.5 31 25 L31 28 C32.8 27 34.5 27.6 34.6 29.2 C34.7 30.6 33 32.5 30 34 L29 35 L29 46';
const FINGERS =
  'M21 18.5 C21 21 21.5 23 22 24.5 M24.5 17.5 C24.6 20 24.8 22 25 24 M27.8 18.4 C27.6 21 27.4 23 27 24.5';
/** Drawn bottom to top; the last hand sits on top and shows its fingers. */
const HAND_ANGLES = [225, 135, 315, 45] as const;

export function BelongingIcon(): ReactElement {
  return (
    <svg {...svgProps}>
      {HAND_ANGLES.map((angle, i) => (
        <g key={angle} transform={`rotate(${angle} 24 24) translate(0 3)`}>
          <path className="about__belief-hand" d={HAND} />
          {i === HAND_ANGLES.length - 1 && <path d={FINGERS} />}
        </g>
      ))}
    </svg>
  );
}

export function CommunityIcon(): ReactElement {
  return (
    <svg {...svgProps}>
      <circle cx="8.5" cy="15" r="3.6" />
      <circle cx="19.5" cy="13.5" r="3.6" />
      <circle cx="30" cy="14.5" r="3.6" />
      <circle cx="40.5" cy="13" r="3.6" />
      <path d="M3 44 V29 C3 25 5.5 22.5 8.5 22.5" />
      <path d="M45.5 44 V28 C45.5 23.5 43.5 21 40.5 21" />
      <path d="M14 44 V33 M25 44 V33 M35.5 44 V33" />
      <path d="M4 30 C6 26 11 25 14.5 27 C16 22.5 23 21.5 25 26 C27 22.5 33.5 22.5 35.5 26 C37.5 22 43.5 22 45 27" />
    </svg>
  );
}

export function DevotionIcon(): ReactElement {
  return (
    <svg {...svgProps}>
      <path d="M24 24 C18.5 20 16 17.2 16 14 C16 11.6 17.8 10 20 10 C21.8 10 23.2 11.1 24 12.6 C24.8 11.1 26.2 10 28 10 C30.2 10 32 11.6 32 14 C32 17.2 29.5 20 24 24 Z" />
      <path d="M24 3 V5.5 M13 7.5 L14.8 9.2 M35 7.5 L33.2 9.2" />
      <path d="M3 33 C8 31.5 11 30.5 14 30.5 C17 30.5 19 32 22 32 H33 C35 32 35 34.6 33 34.6 H24" />
      <path d="M33 32 C36 31 40 29 42.5 28.2 C44.5 27.6 45.5 29.8 44 31 C40 34.5 35 38.5 30 40 C25 41.5 17 41 11 40.5 L3 41" />
    </svg>
  );
}
