import React from 'react';
import { Calendar, Clock } from 'lucide-react';
import type { EventContent } from '../../content/events';
import { formatEventDate } from '../../features/events/formatEventDate';
import { VigilCandle } from './VigilCandle';

export interface EventCardProps {
  event: EventContent;
  date: Date;
  /** Bound state: the vigil shows its bound line. */
  bound: boolean;
}

export function EventCard({ event, date, bound }: EventCardProps): React.ReactElement {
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
        <p className="event-card__when">
          <Calendar className="event-card__icon" size={16} aria-hidden="true" />
          <time dateTime={date.toISOString().slice(0, 10)}>{dateLabel}</time>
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
