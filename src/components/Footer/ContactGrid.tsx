import React, { useState } from 'react';
import { CONTACT_COLUMNS, type ContactColumn } from '../../content/contactGrid';
import { stayConnectedContent } from '../../content/stayConnected';
import { useLive } from '../../features/live/useLive';
import { LivePill } from '../StayConnected/LivePill';
import { GivingModal } from './GivingModal';
import { SermonsModal } from './SermonsModal';
import './ContactGrid.css';

type Id = ContactColumn['id'];

const PATHS: Record<Id, React.ReactElement> = {
  email: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  call: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  find: (
    <>
      <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  giving: (
    <>
      <path d="M12 20s-8-4.8-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.200 12 20 12 20Z" />
    </>
  ),
  sermons: (
    <>
      <path d="M4 5h7a2 2 0 0 1 1 .3A2 2 0 0 1 13 5h7v14h-7a2 2 0 0 0-1 .3 2 2 0 0 0-1-.3H4Z" />
      <path d="M12 5.300V19" />
    </>
  ),
  live: (
    <>
      <circle cx="12" cy="12" r="2" />
      <path d="M7.500 7.500a6.400 6.400 0 0 0 0 9M16.500 7.500a6.400 6.400 0 0 1 0 9" />
    </>
  ),
};

function Icon({ id }: { id: Id }): React.ReactElement {
  return (
    <svg
      className="contact-grid__icon"
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[id]}
    </svg>
  );
}

export function ContactGrid(): React.ReactElement {
  const live = useLive();
  const [modal, setModal] = useState<'giving' | 'sermons' | null>(null);

  return (
    <section className="contact-grid" aria-label="Contact">
      <ul className="contact-grid__list">
        {CONTACT_COLUMNS.map((col) => (
          <li key={col.id} className="contact-grid__item">
            <Icon id={col.id} />
            <p className="contact-grid__title">{col.title}</p>
            {col.action === 'live' && live ? (
              <LivePill label={stayConnectedContent.watchLive.livePill} />
            ) : (
              <p className="contact-grid__line">{col.line}</p>
            )}
            {col.action === 'giving' || col.action === 'sermons' ? (
              <button
                type="button"
                className="contact-grid__button"
                onClick={() => setModal(col.action as 'giving' | 'sermons')}
              >
                {col.buttonLabel}
              </button>
            ) : null}
          </li>
        ))}
      </ul>
      <GivingModal open={modal === 'giving'} onClose={() => setModal(null)} />
      <SermonsModal open={modal === 'sermons'} onClose={() => setModal(null)} />
    </section>
  );
}

export default ContactGrid;
