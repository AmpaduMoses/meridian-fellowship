import React from 'react';
import { Modal } from '../Modal/Modal';
import { SERMONS, sermonsContent } from '../../content/contactGrid';

export interface SermonsModalProps {
  open: boolean;
  onClose: () => void;
}

/** A plain list of titles and dates. No audio element. */
export function SermonsModal({ open, onClose }: SermonsModalProps): React.ReactElement {
  return (
    <Modal open={open} title={sermonsContent.title} closeLabel={sermonsContent.closeLabel} onClose={onClose}>
      <ul className="contact-modal__sermons">
        {SERMONS.map((s) => (
          <li key={s.title} className="contact-modal__sermon">
            <span className="contact-modal__sermon-title">{s.title}</span>
            <span className="contact-modal__sermon-date">{s.date}</span>
          </li>
        ))}
      </ul>
    </Modal>
  );
}

export default SermonsModal;
