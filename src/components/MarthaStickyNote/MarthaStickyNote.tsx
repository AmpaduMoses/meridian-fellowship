import React, { useId, useState } from 'react';
import { joinHooksContent } from '../../content/joinHooks';
import { isJoined } from '../../features/registration/storage';
import './MarthaStickyNote.css';

/**
 * Yellow sticky note in Martha's handwriting, shown beside the hero join button
 * until the visitor has joined (a completed Reveal implies joined).
 * The note is a button; the follow-up line sits beneath it, outside the button.
 */
export function MarthaStickyNote(): React.ReactElement | null {
  const [joined] = useState<boolean>(isJoined);
  const [open, setOpen] = useState(false);
  const lineId = useId();

  if (joined) return null;
  return (
    <div className="martha-sticky">
      <button
        type="button"
        className="martha-sticky__note"
        aria-expanded={open}
        aria-controls={lineId}
        onClick={() => setOpen((v) => !v)}
      >
        {joinHooksContent.stickyNote}
      </button>
      <p id={lineId} className="martha-sticky__line" hidden={!open}>
        {joinHooksContent.stickyNoteFollowUp}
      </p>
    </div>
  );
}

export default MarthaStickyNote;
