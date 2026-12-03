import React from 'react';
import { stayConnectedContent } from '../../content/stayConnected';
import { NewsletterCard } from './NewsletterCard';
import { WatchLiveCard } from './WatchLiveCard';
import './StayConnected.css';

export function StayConnected(): React.ReactElement {
  return (
    <section id="stay-connected" className="stay-connected" aria-labelledby="stay-connected-heading">
      <div className="stay-connected__inner">
        <h2 id="stay-connected-heading" className="stay-connected__heading">
          {stayConnectedContent.heading}
        </h2>
        <div className="stay-connected__grid">
          <NewsletterCard />
          <WatchLiveCard />
        </div>
      </div>
    </section>
  );
}

export default StayConnected;
