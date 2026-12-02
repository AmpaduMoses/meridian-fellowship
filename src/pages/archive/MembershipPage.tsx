import { useState } from 'react'
import type { FormEvent } from 'react'
import { JoinedLine } from '../../components/archive/Member/JoinedLine'
import { useMember } from '../../components/archive/Member/MemberContext'
import { GoldRule } from '../../components/archive/Ornaments/Rules'
import { Sigil } from '../../components/archive/Ornaments/Sigil'
import { PageHeading } from '../../components/archive/PageShell/PageHeading'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import { membershipContent as c } from '../../content/archive/membership'
import { usePageMeta } from '../../features/archive/usePageMeta'
import './MembershipPage.css'

export default function MembershipPage() {
  usePageMeta(c.metaTitle, c.metaDescription)
  const { fullName, issueCard } = useMember()
  const [name, setName] = useState(fullName)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    issueCard(name)
  }

  return (
    <PageShell>
      <section className="am-membership">
        <div className="am-membership__left">
          <PageHeading eyebrow={c.eyebrow} title={c.title}>
            {c.intro}
          </PageHeading>
          <form className="am-membership__form" onSubmit={submit}>
            <label htmlFor="am-member-full-name" className="am-membership__label">
              {c.nameLabel}
            </label>
            <div className="am-membership__row">
              <input
                id="am-member-full-name"
                className="am-membership__input"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="off"
                aria-describedby="am-member-helper"
              />
              <button type="submit" className="am-btn-rite am-membership__submit">
                {c.submitLabel}
              </button>
            </div>
            <p id="am-member-helper" className="am-membership__helper">
              {c.helperText}
            </p>
          </form>
          <ul className="am-membership__list">
            {c.listLines.map((line) => (
              <li key={line.text}>
                {line.text}
                {line.red && <span className="am-membership__red">{line.red}</span>}
              </li>
            ))}
          </ul>
        </div>

        <div className="am-membership__card-wrap">
          <div className="am-brass am-membership__edge">
            <article className="am-membership__card">
              <div className="am-membership__inner" aria-hidden="true" />
              <header className="am-membership__card-head">
                <div className="am-membership__brand">
                  <Sigil className="am-membership__sigil" />
                  <span className="am-membership__org">{c.cardOrg}</span>
                </div>
                <span className="am-membership__kind">{c.cardLabel}</span>
              </header>
              <div className="am-membership__ident">
                <p className="am-membership__name">{fullName}</p>
                <h2 className="am-membership__number">{c.cardNumber}</h2>
              </div>
              <footer className="am-membership__card-foot">
                <GoldRule />
                <div className="am-membership__foot-row">
                  <JoinedLine className="am-membership__joined" />
                  <p className="am-lucia-script am-membership__received">{c.cardReceivedBy}</p>
                </div>
              </footer>
            </article>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
