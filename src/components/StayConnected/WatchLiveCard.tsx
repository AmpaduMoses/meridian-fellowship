import React from 'react';
import { stayConnectedContent } from '../../content/stayConnected';
import { useLive } from '../../features/live/useLive';
import { LivePill } from './LivePill';

export function WatchLiveCard(): React.ReactElement {
  const live = useLive();
  const copy = stayConnectedContent.watchLive;
  return (
    <div className="stay-card watch-live-card">
      <h3 className="stay-card__heading">{copy.heading}</h3>
      {live ? (
        <LivePill label={copy.livePill} />
      ) : (
        <p className="stay-card__line">{copy.nextStream}</p>
      )}
    </div>
  );
}

export default WatchLiveCard;
