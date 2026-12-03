/**
 * Gatherings — The Meridian Fellowship
 *
 * Lists the church's regular meeting times. Content is loaded from
 * src/content/gatherings.ts so no copy lives in this file.
 *
 * Each row shows the event name, day, and time. Items marked
 * membersOnly receive a visible "Members only" badge.
 *
 * Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 13.1
 */

import React from 'react';
import { gatherings } from '../../content/gatherings';
import { fillTemplate } from '../../content/signup';
import { isBound, readFirstName } from '../../features/registration/storage';
import './Gatherings.css';

export function Gatherings(): React.ReactElement {
  // Bound ending: the Vigil card tells the player their seat is ready.
  const [boundName] = React.useState<string | undefined>(() => (isBound() ? readFirstName() : undefined));
  return (
    <section id="gatherings" className="gatherings" aria-labelledby="gatherings-heading">
      <div className="gatherings__inner">
        <h2 id="gatherings-heading" className="gatherings__heading">
          Join Us
        </h2>
        <p className="gatherings__subheading">
          All are welcome. Come as you are.
        </p>

        <ul className="gatherings__list" role="list">
          {gatherings.map((item) => (
            <li key={item.name} className="gatherings__row">
              <div className="gatherings__name-wrap">
                <span className="gatherings__name">{item.name}</span>
                {item.membersOnly && (
                  <span className="gatherings__badge label-meta" aria-label="Members only">
                    Members only
                  </span>
                )}
              </div>
              <div className="gatherings__meta">
                <span className="gatherings__day label-caps">{item.day}</span>
                <span className="gatherings__separator" aria-hidden="true">·</span>
                <time className="gatherings__time">{item.time}</time>
              </div>
              {boundName && item.boundNote ? (
                <p className="gatherings__seat">{fillTemplate(item.boundNote, { firstName: boundName })}</p>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Gatherings;
