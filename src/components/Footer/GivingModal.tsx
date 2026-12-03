import React, { useState } from 'react';
import { Modal } from '../Modal/Modal';
import { GIVING_AMOUNTS, givingContent } from '../../content/contactGrid';

export interface GivingModalProps {
  open: boolean;
  onClose: () => void;
}

/** Choosing an amount only shows a thank-you. No payment, no request. */
export function GivingModal({ open, onClose }: GivingModalProps): React.ReactElement {
  const [chosen, setChosen] = useState(false);

  const [prevOpen, setPrevOpen] = useState(open);
  if (prevOpen !== open) {
    setPrevOpen(open);
    if (!open) setChosen(false);
  }

  return (
    <Modal open={open} title={givingContent.title} closeLabel={givingContent.closeLabel} onClose={onClose}>
      {chosen ? (
        <p className="contact-modal__text" role="status">
          {givingContent.thankYou}
        </p>
      ) : (
        <>
          <p className="contact-modal__text">{givingContent.text}</p>
          <ul className="contact-modal__amounts">
            {GIVING_AMOUNTS.map((amount) => (
              <li key={amount}>
                <button type="button" className="contact-grid__button" onClick={() => setChosen(true)}>
                  {amount}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </Modal>
  );
}

export default GivingModal;
