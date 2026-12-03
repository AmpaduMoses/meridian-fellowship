import React from 'react';
import { prayerPageContent } from '../../content/prayer';
import {
  isPrayerTextValid,
  normalisePrayer,
  savePrayer,
  type PlayerPrayer,
} from '../../features/prayer/prayerStorage';
import './Prayer.css';

export interface PrayerFormProps {
  /** Called with the saved prayer after a valid submit. */
  onSubmitted: (prayer: PlayerPrayer) => void;
}

export function PrayerForm({ onSubmitted }: PrayerFormProps): React.ReactElement {
  const [text, setText] = React.useState('');
  const [firstName, setFirstName] = React.useState('');
  const [error, setError] = React.useState(false);
  const [confirmed, setConfirmed] = React.useState(false);
  const textRef = React.useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!isPrayerTextValid(text)) {
      setError(true);
      setConfirmed(false);
      textRef.current?.focus();
      return;
    }
    const prayer = normalisePrayer({ text, firstName });
    if (!prayer) {
      setError(true);
      textRef.current?.focus();
      return;
    }
    savePrayer(prayer);
    setError(false);
    setConfirmed(true);
    setText('');
    setFirstName('');
    onSubmitted(prayer);
  };

  return (
    <form className="prayer-form" onSubmit={handleSubmit} noValidate>
      <h2 className="prayer-form__heading">{prayerPageContent.formHeading}</h2>

      <label className="prayer-form__label label-caps" htmlFor="prayer-text">
        {prayerPageContent.textLabel}
      </label>
      <textarea
        id="prayer-text"
        ref={textRef}
        className="prayer-form__textarea"
        value={text}
        maxLength={prayerPageContent.maxLength}
        rows={4}
        required
        aria-required="true"
        aria-invalid={error}
        aria-describedby={error ? 'prayer-text-error' : undefined}
        onChange={(e) => {
          setText(e.target.value);
          if (error) setError(false);
        }}
      />
      {error ? (
        <p id="prayer-text-error" className="prayer-form__error" role="alert">
          {prayerPageContent.emptyError}
        </p>
      ) : null}

      <label className="prayer-form__label label-caps" htmlFor="prayer-name">
        {prayerPageContent.firstNameLabel}
      </label>
      <input
        id="prayer-name"
        className="prayer-form__input"
        type="text"
        value={firstName}
        maxLength={prayerPageContent.maxNameLength}
        autoComplete="off"
        onChange={(e) => setFirstName(e.target.value)}
      />

      <button type="submit" className="prayer-form__submit">
        {prayerPageContent.submitLabel}
      </button>

      <p className="prayer-form__confirmation" aria-live="polite">
        {confirmed ? prayerPageContent.confirmation : ''}
      </p>
    </form>
  );
}

export default PrayerForm;
