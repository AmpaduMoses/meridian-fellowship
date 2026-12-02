import type { CSSProperties } from 'react';
import { LUCIA_NOTES } from '../../../content/archive/correspondence';
import './LuciaNotes.css';

/** Static per-note tilt in degrees (Requirement 16.11). */
const TILTS: readonly number[] = [-2, 1, -1];

/** A pressed herb taped to the corner of a note (Requirement 15.10). Decorative. */
function PressedHerb() {
  return (
    <span className="am-lucia-note__herb" aria-hidden="true">
      <svg viewBox="0 0 40 60" fill="none" focusable="false">
        <g stroke="color-mix(in oklab, var(--am-glass-emerald) 35%, var(--am-ink))" strokeWidth="1.4" strokeLinecap="round">
          <path d="M20 58C19 40 21 22 20 6" />
          <path d="M20 46C12 44 8 38 7 32M20 46C28 44 32 38 33 32M20 32C13 30 10 25 9 20M20 32C27 30 30 25 31 20M20 19C15 17 13 13 13 9M20 19C25 17 27 13 27 9" />
        </g>
        <g fill="color-mix(in oklab, var(--am-glass-emerald) 30%, var(--am-paper-stain))" fillOpacity="0.75">
          <ellipse cx="7" cy="31" rx="3" ry="5" transform="rotate(-25 7 31)" />
          <ellipse cx="33" cy="31" rx="3" ry="5" transform="rotate(25 33 31)" />
          <ellipse cx="9" cy="19" rx="2.6" ry="4.4" transform="rotate(-25 9 19)" />
          <ellipse cx="31" cy="19" rx="2.6" ry="4.4" transform="rotate(25 31 19)" />
          <ellipse cx="20" cy="5" rx="2.6" ry="4.6" />
        </g>
      </svg>
      <span className="am-lucia-note__tape" />
    </span>
  );
}

/** Lucia's three notes as a single centred column (Requirement 16). */
export function LuciaNotes() {
  return (
    <div className="am-lucia-notes">
      {LUCIA_NOTES.map((note, i) => {
        const style: CSSProperties = { transform: `rotate(${TILTS[i % TILTS.length]}deg)` };
        return (
          <article key={i} className="am-paper am-lucia-note" style={style} aria-label={`Note ${i + 1}`}>
            <p className="am-lucia-note__body">{note.body}</p>
            <p className="am-lucia-note__verse">{note.verse}</p>
            <PressedHerb />
          </article>
        );
      })}
    </div>
  );
}

export default LuciaNotes;
