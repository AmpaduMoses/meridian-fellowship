import {
  HELP_HEADING,
  HELP_LINES,
  REAL_CASES,
  REAL_CASES_HEADING,
  REAL_CASES_INTRO,
  REAL_CASES_NOTE,
} from '../../../content/archive/realCases'
import './RealCases.css'

/** Real, sourced cases that mirror the game's warning signs. Short cards, each with its source. */
export function RealCases() {
  return (
    <section className="am-cases" aria-labelledby="am-cases-heading">
      <h2 id="am-cases-heading" className="am-daylight__heading">
        {REAL_CASES_HEADING}
      </h2>
      <p className="am-cases__intro">{REAL_CASES_INTRO}</p>
      <ul className="am-cases__grid">
        {REAL_CASES.map((c) => (
          <li key={c.id} className="am-cases__card">
            <p className="am-cases__meta">
              <span className="am-cases__where">{c.where}</span>
              <span className="am-cases__sign">{c.sign}</span>
            </p>
            <p className="am-cases__text">{c.text}</p>
            <a className="am-cases__source" href={c.sourceUrl} target="_blank" rel="noopener noreferrer">
              Source: {c.sourceLabel}
              <span className="am-cases__sr"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="am-cases__note">{REAL_CASES_NOTE}</p>
    </section>
  )
}

/** Who to talk to. Plain and practical. */
export function HelpLines() {
  return (
    <section className="am-help" aria-labelledby="am-help-heading">
      <h2 id="am-help-heading" className="am-help__heading">
        {HELP_HEADING}
      </h2>
      <ul className="am-help__list">
        {HELP_LINES.map((line) => (
          <li key={line.text}>
            {line.url ? (
              <a href={line.url} target="_blank" rel="noopener noreferrer">
                {line.text}
                <span className="am-cases__sr"> (opens in a new tab)</span>
              </a>
            ) : (
              line.text
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default RealCases
