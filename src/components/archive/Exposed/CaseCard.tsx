import { useEffect, useId, useRef } from 'react';
import type { CaseCard as CaseCardEntry } from '../../../content/archive/exposed';
import './CaseCard.css';

export interface CaseCardProps {
  readonly card: CaseCardEntry;
  readonly onClose: () => void;
  /** Element to return focus to on close. Defaults to the element focused before mount. */
  readonly openerRef?: React.RefObject<HTMLElement | null>;
}

const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

export function CaseCard({ card, onClose, openerRef }: CaseCardProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const opener = openerRef?.current ?? null;
    closeRef.current?.focus();
    return () => {
      const target = opener ?? previous;
      if (target && target.isConnected) target.focus();
    };
  }, [openerRef]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>): void => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      onClose();
      return;
    }
    if (e.key === 'Tab' && dialogRef.current) {
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  return (
    <div className="case-card__backdrop" onKeyDown={onKeyDown}>
      <div
        ref={dialogRef}
        className="case-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button ref={closeRef} type="button" className="case-card__close" onClick={onClose}>
          Close
        </button>
        <h2 id={titleId} className="case-card__title">
          {card.title}
        </h2>
        {card.photo && (
          <figure className="case-card__photo">
            <img src={card.photo} alt={card.photoCaption ?? card.title} />
            {card.photoCaption && <figcaption>{card.photoCaption}</figcaption>}
          </figure>
        )}
        {card.paragraphs.map((p, i) => (
          <p key={i} className="case-card__para">
            {p}
          </p>
        ))}
        {card.threadsTo && card.threadsTo.length > 0 && (
          <ul className="case-card__threads" aria-label="Threads to">
            {card.threadsTo.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
