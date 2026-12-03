import React from 'react';
import { prayerPageContent } from '../../content/prayer';
import { Candle } from './Candle';
import './Prayer.css';

export interface PrayerCardProps {
  id: string;
  text: string;
  /** First name, initial or "anonymous". */
  byline: string;
  /** Already formatted, e.g. "September 1983". */
  dateLabel: string;
  answered?: boolean;
  /** Marks the player's own card. */
  mine?: boolean;
}

export function PrayerCard({ id, text, byline, dateLabel, answered = false, mine = false }: PrayerCardProps): React.ReactElement {
  return (
    <li
      className={`prayer-card${mine ? ' prayer-card--mine' : ''}`}
      data-prayer-id={id}
      data-answered={answered ? 'true' : undefined}
    >
      <Candle />
      <svg className="prayer-card__tick" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
        <path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <p className="prayer-card__text">{text}</p>
      <p className="prayer-card__by label-meta">{byline}</p>
      <p className="prayer-card__date label-meta">{dateLabel}</p>
      {answered ? <span className="prayer-card__stamp">{prayerPageContent.answeredLabel}</span> : null}
    </li>
  );
}

export default PrayerCard;
