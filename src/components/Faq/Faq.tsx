/**
 * Faq — The Meridian Fellowship
 *
 * Single-open accordion. State comes from features/faq/faqReducer;
 * copy comes from src/content/faq.ts.
 *
 * Requirements: 7.2 to 7.10
 */

import React from 'react';
import { FAQ_ITEMS, faqHeading } from '../../content/faq';
import { faqReducer, initialFaqState } from '../../features/faq/faqReducer';
import './Faq.css';

export function Faq(): React.ReactElement {
  const [state, dispatch] = React.useReducer(faqReducer, initialFaqState);

  return (
    <section id="faq" className="faq" aria-labelledby="faq-heading">
      <div className="faq__inner">
        <h2 id="faq-heading" className="faq__heading">
          {faqHeading}
        </h2>
        <div className="faq__list">
          {FAQ_ITEMS.map((item, index) => {
            const open = state.openIndex === index;
            const buttonId = `faq-q-${item.id}`;
            const panelId = `faq-a-${item.id}`;
            return (
              <div key={item.id} className="faq__item">
                <h3 className="faq__question-wrap">
                  <button
                    type="button"
                    id={buttonId}
                    className="faq__question"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => dispatch({ type: 'toggle', index })}
                  >
                    <span>{item.question}</span>
                    <span className="faq__icon" aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="faq__panel"
                  hidden={!open}
                >
                  <p className="faq__answer">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Faq;
