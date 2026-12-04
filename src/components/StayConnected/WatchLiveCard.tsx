import React from 'react';
import { Eye, Lock, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { isJoined } from '../../features/registration/storage';
import { stayConnectedContent } from '../../content/stayConnected';
import { useLive } from '../../features/live/useLive';
import { LivePill } from './LivePill';

/** Milliseconds until the next Sunday 10:00 local time. */
function msUntilNextStream(now: Date): number {
  const next = new Date(now);
  next.setHours(10, 0, 0, 0);
  const daysAhead = (7 - now.getDay()) % 7;
  next.setDate(now.getDate() + daysAhead);
  if (next.getTime() <= now.getTime()) next.setDate(next.getDate() + 7);
  return next.getTime() - now.getTime();
}

function formatCountdown(ms: number): string {
  const totalMinutes = Math.max(0, Math.floor(ms / 60000));
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;
  const parts: string[] = [];
  if (days > 0) parts.push(`${days} ${days === 1 ? 'day' : 'days'}`);
  if (hours > 0) parts.push(`${hours} ${hours === 1 ? 'hr' : 'hrs'}`);
  if (days === 0) parts.push(`${minutes} min`);
  return `Starts in ${parts.join(', ')}`;
}

/**
 * Watch Live: styled like a paused video player. Off air it shows a countdown
 * to Sunday's stream, and a viewer count that is never quite zero.
 */
export function WatchLiveCard(): React.ReactElement {
  const live = useLive();
  const copy = stayConnectedContent.watchLive;
  const [now, setNow] = React.useState<Date>(() => new Date());
  const [joined] = React.useState<boolean>(() => isJoined());

  React.useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="stay-card watch-live-card">
      <h3 className="stay-card__heading">{copy.heading}</h3>
      <div className="watch-live__screen" role="group" aria-label={live ? copy.liveAria : copy.offlineAria}>
        <div className="watch-live__top">
          {live ? (
            <LivePill label={copy.livePill} />
          ) : (
            <span className="watch-live__status">
              <span className="watch-live__dot" aria-hidden="true" />
              {copy.offline}
            </span>
          )}
          <span className="watch-live__viewers">
            <Eye size={14} aria-hidden="true" />
            {copy.viewers}
          </span>
        </div>
        {live && !joined ? (
          // The midnight Vigil is members only, so the stream is locked to visitors.
          <span className="watch-live__locked">
            <Lock size={22} aria-hidden="true" />
            <span>{copy.membersOnly}</span>
            <Link to="/join" className="watch-live__join">
              {copy.joinToWatch}
            </Link>
          </span>
        ) : (
          <span className="watch-live__play" aria-hidden="true">
            <Play size={26} />
          </span>
        )}
        <div className="watch-live__bottom">
          {live ? (
            <span>{copy.liveLine}</span>
          ) : (
            <>
              <span>{copy.nextStream}</span>
              <span className="watch-live__countdown">{formatCountdown(msUntilNextStream(now))}</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default WatchLiveCard;
