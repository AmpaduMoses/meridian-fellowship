import React, { useId, useState } from 'react';
import { Mail } from 'lucide-react';
import { stayConnectedContent } from '../../content/stayConnected';
import { isEmailLike } from '../../features/forms/email';
import { readFirstName } from '../../features/registration/storage';
import { setSubscriberEmail } from '../../features/newsletter/subscriber';
import { safeSession } from '../../features/storage/safeStorage';
import { SUBSCRIBED_KEY } from '../../content/archive/mail';

/** The Messenger has gone out every Friday since the first one, 8 June 1906. */
function nextIssue(now: Date): { number: number; date: Date } {
  const next = new Date(now);
  next.setHours(0, 0, 0, 0);
  next.setDate(next.getDate() + ((5 - next.getDay() + 7) % 7 || 7));
  const first = new Date(1906, 5, 8);
  const weeks = Math.round((next.getTime() - first.getTime()) / (7 * 24 * 60 * 60 * 1000));
  return { number: weeks + 1, date: next };
}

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
      // Memory only (never storage). Only the flag "subscribed" is stored, not the address.
      setSubscriberEmail(email.trim());
      safeSession.set(SUBSCRIBED_KEY, '1');
      setEmail('');
      setStatus('done');
    } else {
      setStatus('invalid');
    }
  };

  return (
    <div className="stay-card newsletter-card">
      <h3 className="stay-card__heading">{copy.heading}</h3>
      {status === 'done' ? (
        // Subscribed: the form is gone. You're on the list now.
        <div className="newsletter-card__done" role="status">
          <p className="newsletter-card__thanks">
            <Mail size={18} aria-hidden="true" />
            {copy.thankYou}
          </p>
          {(() => {
            const issue = nextIssue(new Date());
            const name = readFirstName();
            return (
              <div className="newsletter-issue">
                <p className="newsletter-issue__masthead">{copy.issueTitle}</p>
                <p className="newsletter-issue__meta">
                  Issue {issue.number.toLocaleString('en-US')} ·{' '}
                  {issue.date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
                </p>
                <ul className="newsletter-issue__list">
                  <li>
                    <span>{copy.issueSermon}</span>
                    <em>{copy.issueSermonTitle}</em>
                  </li>
                  <li>
                    <span>{copy.issuePrayers}</span>
                    <em>{copy.issuePrayersCount}</em>
                  </li>
                  <li>
                    <span>{copy.issueNew}</span>
                    <em className="newsletter-issue__you">{name ? `${name} (you)` : copy.issueYou}</em>
                  </li>
                </ul>
              </div>
            );
          })()}
          <p className="stay-card__small quote-italic">{copy.smallLine}</p>
        </div>
      ) : (
        <form className="newsletter-card__form" onSubmit={onSubmit} noValidate>
          <p className="stay-card__line newsletter-card__intro">{copy.whatYouGet}</p>
          <label htmlFor={inputId} className="label-caps newsletter-card__label">
            {copy.emailLabel}
          </label>
          <div className="newsletter-card__row">
            <input
              id={inputId}
              className="newsletter-card__input"
              type="email"
              autoComplete="off"
              placeholder={copy.placeholder}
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
          <p className="newsletter-card__fiction">{copy.fictionNote}</p>
        </form>
      )}
    </div>
  );
}

export default NewsletterCard;
