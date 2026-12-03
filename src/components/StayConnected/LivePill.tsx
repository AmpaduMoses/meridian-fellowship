import React from 'react';

/** Static red pill. No animation, so it cannot breach the flashing limits (5.10). */
export function LivePill({ label }: { label: string }): React.ReactElement {
  return <span className="live-pill">{label}</span>;
}

export default LivePill;
