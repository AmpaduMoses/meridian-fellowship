/**
 * Lightbox: modal view of an entire, uncropped image with a caption.
 * Focus moves to the close button on open and returns to the previously
 * focused element on close. Tab is trapped; body scroll is locked.
 */
import React, { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import './Lightbox.css';

export interface LightboxProps {
  src: string;
  alt: string;
  caption: string;
  closeLabel: string;
  onClose: () => void;
}

export function Lightbox({ src, alt, caption, closeLabel, onClose }: LightboxProps): React.ReactElement {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  const titleId = useId();

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
      } else if (e.key === 'Tab') {
        // The close button is the only focusable element: keep focus on it.
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, []);

  return createPortal(
    <div className="lightbox" onClick={onClose} data-testid="lightbox-overlay">
      <div
        ref={dialogRef}
        className="lightbox__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button
          ref={closeRef}
          type="button"
          className="lightbox__close"
          aria-label={closeLabel}
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
        >
          <span aria-hidden="true">&times;</span>
        </button>
        <img className="lightbox__img" src={src} alt={alt} onClick={(e) => e.stopPropagation()} />
        <p id={titleId} className="lightbox__caption" onClick={(e) => e.stopPropagation()}>
          {caption}
        </p>
      </div>
    </div>,
    document.body,
  );
}

export default Lightbox;
