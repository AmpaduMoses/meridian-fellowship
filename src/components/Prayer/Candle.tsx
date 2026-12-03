import React from 'react';
import './Prayer.css';

/**
 * A small CSS candle. The flame flickers with a slow transform/opacity
 * animation (about 3 s per cycle). Under prefers-reduced-motion the flame is
 * static (see Prayer.css).
 */
export function Candle(): React.ReactElement {
  return (
    <span className="candle" aria-hidden="true">
      <span className="candle__flame" />
      <span className="candle__wick" />
      <span className="candle__body" />
    </span>
  );
}

export default Candle;
