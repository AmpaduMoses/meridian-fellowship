/**
 * VisitForm: four labelled inputs held in component state only.
 * Submitting swaps the form for a confirmation. No network request, no storage.
 * Values are discarded when the dialog unmounts this component.
 */
import React, { useState } from 'react';
import { homeVisitsContent } from '../../content/homeVisits';
import type { VisitField } from '../../content/homeVisits';
import './HomeVisits.css';

type Values = Record<VisitField['id'], string>;

const EMPTY: Values = { address: '', household: '', bestTime: '', family: '' };

export function VisitForm(): React.ReactElement {
  const [values, setValues] = useState<Values>(EMPTY);
  const [sent, setSent] = useState(false);
  const idPrefix = React.useId();

  if (sent) {
    return (
      <p className="visit-form__confirmation" role="status">
        {homeVisitsContent.confirmation}
      </p>
    );
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <form className="visit-form" onSubmit={handleSubmit}>
      <p className="visit-form__fiction-note">{homeVisitsContent.fictionNote}</p>
      {homeVisitsContent.fields.map((field) => {
        const id = `${idPrefix}-${field.id}`;
        return (
          <div key={field.id} className="visit-form__field">
            <label htmlFor={id} className="visit-form__label">
              {field.label}
            </label>
            <input
              id={id}
              type="text"
              className="visit-form__input"
              placeholder={field.placeholder}
              autoComplete="off"
              value={values[field.id]}
              onChange={(e) => setValues((v) => ({ ...v, [field.id]: e.target.value }))}
            />
          </div>
        );
      })}
      <button type="submit" className="home-visits__button">
        {homeVisitsContent.submitLabel}
      </button>
    </form>
  );
}

export default VisitForm;
