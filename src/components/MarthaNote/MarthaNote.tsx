import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { boundContent } from '../../content/signup';
import { archivePath } from '../../features/archive/routes';
import { isBound } from '../../features/registration/storage';
import './MarthaNote.css';

/**
 * Bound ending: a small line in Martha's blue handwriting at the bottom of the
 * homepage. It fades in after a few seconds and links back to The Way Out.
 * Renders nothing unless the player is bound.
 */
export function MarthaNote(): React.ReactElement | null {
  const [bound] = useState<boolean>(isBound);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!bound) return undefined;
    const id = window.setTimeout(() => setVisible(true), boundContent.marthaDelayMs);
    return () => window.clearTimeout(id);
  }, [bound]);

  if (!bound) return null;
  return (
    <p className="martha-note" data-visible={visible}>
      <Link to={archivePath('way-out')} className="martha-note__link" tabIndex={visible ? 0 : -1}>
        {boundContent.marthaLine}
      </Link>
    </p>
  );
}

export default MarthaNote;
