import React, { useId, useState } from 'react';
import { stayConnectedContent } from '../../content/stayConnected';
import { isEmailLike } from '../../features/forms/email';

type Status = 'idle' | 'invalid' | 'done';

/** The email lives in useState only. It is cleared on submit and never stored or sent. */
export function NewsletterCard(): React.ReactElement {
  const copy = stayConnectedContent.newsletter;
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const inputId = useId();
  const errorId = `${inputId}-error`;

  const onSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (isEmailLike(email)) {
      setEmail('');
      setStatus('done');
    } else {
      setStatus('invalid');
    }
  };

  return (
    <div className="stay-card newsletter-card">
      <h3 className="stay-card__heading">{copy.heading}</h3>
      <form className="newsletter-card__form" onSubmit={onSubmit} noValidate>
        <label htmlFor={inputId} className="label-caps newsletter-card__label">
          {copy.emailLabel}
        </label>
        <div className="newsletter-card__row">
          <input
            id={inputId}
            className="newsletter-card__input"
            type="email"
            autoComplete="off"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status !== 'idle') setStatus('idle');
            }}
            aria-invalid={status === 'invalid'}
            aria-describedby={status === 'invalid' ? errorId : undefined}
          />
          <button type="submit" className="newsletter-card__button">
            {copy.buttonLabel}
          </button>
        </div>
        {status === 'invalid' && (
          <p id={errorId} className="newsletter-card__error" role="alert">
            {copy.invalidEmail}
          </p>
        )}
        {status === 'done' && (
          <p className="newsletter-card__thanks" role="status">
            {copy.thankYou}
          </p>
        )}
        <p className="stay-card__small quote-italic">{copy.smallLine}</p>
      </form>
    </div>
  );
}

export default NewsletterCard;
