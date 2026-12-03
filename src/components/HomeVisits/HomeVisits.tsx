/**
 * HomeVisits: headline, text and a "Request a visit" button that opens
 * the VisitForm in a Modal. Copy comes from src/content/homeVisits.ts.
 * Focus returns to the button on close (handled by Modal, repeated here
 * through the button ref for safety).
 */
import React, { useRef, useState } from 'react';
import { homeVisitsContent } from '../../content/homeVisits';
import { Modal } from '../Modal/Modal';
import { VisitForm } from './VisitForm';
import './HomeVisits.css';

export function HomeVisits(): React.ReactElement {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const close = (): void => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <section id="home-visits" className="home-visits" aria-labelledby="home-visits-heading">
      <div className="home-visits__inner">
        <h2 id="home-visits-heading" className="home-visits__heading">
          {homeVisitsContent.headline}
        </h2>
        <p className="home-visits__text">{homeVisitsContent.text}</p>
        <button ref={buttonRef} type="button" className="home-visits__button" onClick={() => setOpen(true)}>
          {homeVisitsContent.buttonLabel}
        </button>
      </div>
      <Modal open={open} title={homeVisitsContent.dialogTitle} closeLabel={homeVisitsContent.closeLabel} onClose={close}>
        <VisitForm />
      </Modal>
    </section>
  );
}

export default HomeVisits;
