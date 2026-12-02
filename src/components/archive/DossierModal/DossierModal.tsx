/**
 * DossierModal: accessible modal for a Lightbearer dossier.
 * Follows the Lightbox pattern: portal, role="dialog", focus moves to the close
 * button on open, Tab is trapped, Escape and the close button close it, body
 * scroll is locked, and focus returns to the opener on close.
 */
import React, { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import './DossierModal.css';

export interface DossierModalProps {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
  closeLabel: string;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface DialogProps extends Omit<DossierModalProps, 'open'> {
  reduceMotion: boolean;
}

function DossierDialog({
  title,
  subtitle,
  onClose,
  children,
  closeLabel,
  reduceMotion,
}: DialogProps): React.ReactElement {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  const titleId = useId();

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key !== 'Tab') return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const items = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (!dialog.contains(active)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      opener?.focus();
    };
  }, []);

  const fade = reduceMotion
    ? { initial: false as const, animate: { opacity: 1 }, exit: { opacity: 1 }, transition: { duration: 0 } }
    : { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.25 } };

  return (
    <motion.div className="dossier-modal" onClick={onClose} data-testid="dossier-overlay" {...fade}>
      <div
        ref={dialogRef}
        className="dossier-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="dossier-modal__header">
          <div>
            <h2 id={titleId} className="dossier-modal__title">
              {title}
            </h2>
            {subtitle ? <p className="dossier-modal__subtitle">{subtitle}</p> : null}
          </div>
          <button
            ref={closeRef}
            type="button"
            className="dossier-modal__close"
            aria-label={closeLabel}
            onClick={onClose}
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </header>
        <div className="dossier-modal__body">{children}</div>
      </div>
    </motion.div>
  );
}

export function DossierModal({ open, children, ...rest }: DossierModalProps): React.ReactElement {
  const reduceMotion = useReducedMotion() ?? false;
  return createPortal(
    <div className="am-root am-modal-host">
      <AnimatePresence>
        {open ? (
          <DossierDialog key="dossier" reduceMotion={reduceMotion} {...rest}>
            {children}
          </DossierDialog>
        ) : null}
      </AnimatePresence>
    </div>,
    document.body,
  );
}

export default DossierModal;
