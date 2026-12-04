import React from 'react';
import { Calendar, Clock } from 'lucide-react';
import type { EventContent } from '../../content/events';
import { formatEventDate } from '../../features/events/formatEventDate';
import { useLive } from '../../features/live/useLive';
import { stayConnectedContent } from '../../content/stayConnected';
import { LivePill } from '../StayConnected/LivePill';
import { VigilCandle } from './VigilCandle';

/** YYYY-MM-DD in the visitor's own time zone (toISOString would use UTC). */
function localIsoDate(d: Date): string {
  const pad = (n: number): string => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export interface EventCardProps {
  event: EventContent;
  date: Date;
  /** Bound state: the vigil shows its bound line. */
  bound: boolean;
}

export function EventCard({ event, date, bound }: EventCardProps): React.ReactElement {
  const live = useLive();
  const line = bound && event.boundLine ? event.boundLine : event.line;
  const dateLabel = formatEventDate(date);
  return (
    <article className={`event-card event-card--${event.id}`}>
      <div className="event-card__media">
        {event.image ? (
          <img
            className="event-card__photo"
            src={event.image}
            alt={event.imageAlt ?? ''}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <VigilCandle />
        )}
      </div>
      <div className="event-card__band">
        <h3 className="event-card__title">{event.title}</h3>
        {event.id === 'vigil' && live ? (
          <LivePill label={stayConnectedContent.watchLive.livePill} />
        ) : null}
        <p className="event-card__when">
          <Calendar className="event-card__icon" size={16} aria-hidden="true" />
          <time dateTime={localIsoDate(date)}>{dateLabel}</time>
        </p>
        <p className="event-card__when">
          <Clock className="event-card__icon" size={16} aria-hidden="true" />
          <span>{event.time}</span>
        </p>
      </div>
      <p className="event-card__line">{line}</p>
    </article>
  );
}

export default EventCard;
