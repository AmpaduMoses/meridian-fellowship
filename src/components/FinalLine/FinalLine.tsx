import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { jumpscareContent } from '../../content/archive/jumpscare';
import './FinalLine.css';

interface FinalLineState {
  showFinalLine?: boolean;
}

/**
 * Shown once, a few seconds after the player arrives from the escape ending
 * (location.state.showFinalLine). Renders nothing otherwise.
 */
export function FinalLine(): React.ReactElement | null {
  const location = useLocation();
  const armed = (location.state as FinalLineState | null)?.showFinalLine === true;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!armed) return undefined;
    const id = window.setTimeout(() => setVisible(true), jumpscareContent.finalLineDelayMs);
    return () => window.clearTimeout(id);
  }, [armed]);

  if (!armed) return null;
  return (
    <p className="final-line" data-visible={visible} aria-hidden={!visible}>
      {jumpscareContent.finalLine}
    </p>
  );
}

export default FinalLine;
