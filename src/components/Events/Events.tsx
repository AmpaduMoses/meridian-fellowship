/**
 * Events: "Upcoming Events" cards under Gatherings.
 * Copy from src/content/events.ts. Dates are computed once per visit.
 *
 * Requirements: 8.1 to 8.13
 */

import React from 'react';
import { EVENTS, eventsHeading } from '../../content/events';
import { nextWeekday } from '../../features/events/nextWeekday';
import { isBound } from '../../features/registration/storage';
import { EventCard } from './EventCard';
import './Events.css';

export function Events(): React.ReactElement {
  const [today] = React.useState<Date>(() => new Date());
  const [bound] = React.useState<boolean>(() => isBound());
  return (
    <section id="events" className="events" aria-labelledby="events-heading">
      <div className="events__inner">
        <h2 id="events-heading" className="events__heading">
          {eventsHeading}
        </h2>
        <div className="events__rule" aria-hidden="true" />
        <div className="events__grid">
          {EVENTS.map((event) => ({ event, date: nextWeekday(today, event.weekday) }))
            // Soonest first, so the dates read in order.
            .sort((a, b) => a.date.getTime() - b.date.getTime())
            .map(({ event, date }) => (
              <EventCard key={event.id} event={event} date={date} bound={bound} />
            ))}
        </div>
      </div>
    </section>
  );
}

export default Events;
