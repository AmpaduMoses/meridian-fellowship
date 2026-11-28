/**
 * Logo — The Meridian Fellowship mark.
 *
 * Upright (default):   solid gold rising-sun semicircle with a Latin cross
 *                      cut out as negative space → public church brand.
 * Rotated 180°:        setting sun + inverted cross → Antimeridian sigil.
 *
 * The same geometry works in both orientations:
 *   • Horizon sits at y=40; the solid arc lives above it.
 *   • Flip 180°: arc drops below the horizon, cross inverts.
 *
 * Usage
 * ─────
 *   <Logo />                      // 32px, gold, upright
 *   <Logo size={48} />
 *   <Logo inverted />             // Antimeridian sigil (post-reveal)
 *   <Logo color="#6E5A2E" />      // tarnished gold for the archive
 *   <Logo color="#E8E0D0" />      // bone — on dark archive backgrounds
 */

import React from 'react';

export interface LogoProps {
  /** Height and width in pixels. Default: 32. */
  size?: number;
  /** Colour for the gold shape and rays. Default: #B8954A. */
  color?: string;
  /** Rotate 180° to reveal the Antimeridian sigil. Default: false. */
  inverted?: boolean;
  /** Extra CSS class names. */
  className?: string;
  /** Accessible label. Auto-set from orientation if omitted. */
  'aria-label'?: string;
  /** Hide from assistive technology (use when inside a labelled link). */
  'aria-hidden'?: boolean | 'true' | 'false';
}

export function Logo({
  size = 32,
  color = '#B8954A',
  inverted = false,
  className,
  'aria-label': ariaLabel,
  'aria-hidden': ariaHidden,
}: LogoProps): React.ReactElement {
  const label =
    ariaLabel ?? (inverted ? 'The Antimeridian sigil' : 'The Meridian Fellowship');

  // A unique mask id per instance avoids conflicts when multiple <Logo>s
  // appear on the same page (e.g. navbar + footer).
  const maskId = React.useId().replace(/:/g, '');

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-label={ariaHidden ? undefined : label}
      aria-hidden={ariaHidden}
      role={ariaHidden ? undefined : 'img'}
      className={className}
      style={{
        display: 'block',
        transform: inverted ? 'rotate(180deg)' : undefined,
        // The reveal's flip animation is applied at the callsite via CSS /
        // Framer Motion so this component stays stateless.
      }}
    >
      {/*
        Geometry (viewBox 64×64)
        ─────────────────────────────────────────────────────────────
        Centre:   cx=32, cy=40
        Arc:      filled semicircle r=20, endpoints (12,40)→(52,40)
        Horizon:  y=40
        Cross void
          Stem:     x 30–34 (4px wide), y 23–40 (base on horizon)
          Crossbar: x 25–39 (14px wide), y 27–31 (upper third of stem)
        Rays:     5 lines, tips r=27, roots r=22, at -70°/-35°/0°/35°/70° from vertical
      */}
      <defs>
        {/* White = show gold fill; black = cut through to background */}
        <mask id={maskId}>
          <path d="M12 40 A20 20 0 0 1 52 40 Z" fill="white" />
          {/* Cross stem cutout */}
          <rect x="30" y="23" width="4"  height="17" fill="black" />
          {/* Crossbar cutout */}
          <rect x="25" y="27" width="14" height="4"  fill="black" />
        </mask>
      </defs>

      {/* Solid gold semicircle — cross is negative space via mask */}
      <path
        d="M12 40 A20 20 0 0 1 52 40 Z"
        fill={color}
        mask={`url(#${maskId})`}
      />

      {/* Horizon line */}
      <line x1="4"  y1="40" x2="60" y2="40" stroke={color} strokeWidth="2" strokeLinecap="round" />

      {/* Five rays evenly spaced at -70°,-35°,0°,35°,70° from vertical */}
      {/* -70° far left  */}
      <line x1="6.63"  y1="30.77" x2="11.33" y2="32.48" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* -35° left      */}
      <line x1="16.51" y1="17.88" x2="19.38" y2="21.98" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/*   0° centre    */}
      <line x1="32"    y1="13"    x2="32"    y2="18"    stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* +35° right     */}
      <line x1="47.49" y1="17.88" x2="44.62" y2="21.98" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* +70° far right */}
      <line x1="57.37" y1="30.77" x2="52.67" y2="32.48" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default Logo;
