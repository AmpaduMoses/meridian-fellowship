import React from 'react';
import { PRAYER_CARDS, prayerPageContent } from '../../content/prayer';
import type { PlayerPrayer } from '../../features/prayer/prayerStorage';
import { PrayerCard } from './PrayerCard';
import './Prayer.css';

export interface PrayerWallProps {
  /** The player's own prayer. Shown first when present. */
  playerPrayer?: PlayerPrayer;
  /** Bound state: the player's card carries the Answered stamp. */
  bound?: boolean;
}

function formatPlayerDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' }).format(d);
}

export function PrayerWall({ playerPrayer, bound = false }: PrayerWallProps): React.ReactElement {
  return (
    <ul className="prayer-wall" aria-label={prayerPageContent.title}>
      {playerPrayer ? (
        <PrayerCard
          key="player"
          id="player"
          text={playerPrayer.text}
          byline={playerPrayer.firstName ?? prayerPageContent.noNameBy}
          dateLabel={formatPlayerDate(playerPrayer.createdAt)}
          answered={bound}
          mine
        />
      ) : null}
      {PRAYER_CARDS.map((card) => (
        <PrayerCard
          key={card.id}
          id={card.id}
          text={card.text}
          byline={card.by}
          dateLabel={card.month ? `${card.month} ${card.year}` : String(card.year)}
          answered={card.answered}
        />
      ))}
    </ul>
  );
}

export default PrayerWall;
