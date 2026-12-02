import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { EyeTriangle } from '../../components/archive/Atmosphere'
import { JoinedLine } from '../../components/archive/Member/JoinedLine'
import { useMember } from '../../components/archive/Member/MemberContext'
import { GoldRule } from '../../components/archive/Ornaments/Rules'
import { GuillocheBorder } from '../../components/archive/Ornaments/GuillocheBorder'
import { InvertedCross } from '../../components/archive/Ornaments/InvertedCross'
import { Sigil } from '../../components/archive/Ornaments/Sigil'
import { WaxSeal } from '../../components/archive/Ornaments/WaxSeal'
import { PageHeading } from '../../components/archive/PageShell/PageHeading'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import { membershipContent as c } from '../../content/archive/membership'
import { useSound } from '../../features/archive/audio/SoundContext'
import { playThud } from '../../features/archive/audio/thud'
import { readStoredFullName } from '../../features/archive/playerName'
import { UNRECORDED_NAME, normalizeName } from '../../features/archive/rules/member'
import { usePageMeta } from '../../features/archive/usePageMeta'
import './MembershipPage.css'

type Stage = 'idle' | 'typing' | 'stamped'

const TYPE_INTERVAL_MS = 60

function prefersReducedMotion(): boolean {
  return (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export default function MembershipPage() {
  usePageMeta(c.metaTitle, c.metaDescription)
  const { fullName, issueCard } = useMember()
  const { enabled: soundOn } = useSound()
  const [stored] = useState(readStoredFullName)
  const [name, setName] = useState(stored ?? fullName)
  const [stage, setStage] = useState<Stage>(stored ? 'stamped' : 'idle')
  const [cardName, setCardName] = useState(stored ?? '')
  const [typed, setTyped] = useState(0)
  const [announce, setAnnounce] = useState('')

  useEffect(() => {
    if (stage !== 'typing') return undefined
    let count = 0
    const timer = window.setInterval(() => {
      count += 1
      setTyped(count)
      if (count >= cardName.length) {
        window.clearInterval(timer)
        setStage('stamped')
        setAnnounce(c.issuedAnnouncement)
        if (soundOn) playThud()
      }
    }, TYPE_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [stage, cardName, soundOn])

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const normalized = normalizeName(name)
    if (normalized === '') return
    issueCard(normalized)
    setCardName(normalized)
    setTyped(0)
    if (prefersReducedMotion()) {
      setStage('stamped')
      setAnnounce(c.issuedAnnouncement)
      if (soundOn) playThud()
    } else {
      setStage('typing')
    }
  }

  const shownName =
    stage === 'idle' ? fullName || UNRECORDED_NAME : stage === 'typing' ? cardName.slice(0, typed) : cardName

  return (
    <PageShell>
      <section className="am-membership">
        <div className="am-membership__left">
          <PageHeading eyebrow={c.eyebrow} title={c.title}>
            {c.intro}
          </PageHeading>
          <div className="am-membership__sr" role="status" aria-live="polite">
            {announce}
          </div>
          {stage === 'idle' && (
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
          )}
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
              <GuillocheBorder className="am-membership__guilloche" />
              <InvertedCross className="am-membership__corner am-membership__corner--tl" />
              <InvertedCross className="am-membership__corner am-membership__corner--tr" />
              <InvertedCross className="am-membership__corner am-membership__corner--bl" />
              <InvertedCross className="am-membership__corner am-membership__corner--br" />
              <EyeTriangle className="am-membership__eye" opacity={0.28} />
              <header className="am-membership__card-head">
                <div className="am-membership__brand">
                  <Sigil className="am-membership__sigil" />
                  <span className="am-membership__org">{c.cardOrg}</span>
                </div>
                <span className="am-membership__kind">{c.cardLabel}</span>
              </header>
              <div className="am-membership__ident">
                <p className="am-membership__motto">{c.cardMotto}</p>
                <p className="am-membership__name" aria-label={stage === 'typing' ? cardName : undefined}>
                  {shownName}
                  {stage === 'typing' && <span aria-hidden="true" className="am-membership__caret" />}
                </p>
                <h2 className="am-membership__number">{c.cardNumber}</h2>
              </div>
              {stage === 'stamped' && (
                <WaxSeal className="am-membership__seal">
                  <span className="am-membership__seal-text">{c.sealLabel}</span>
                </WaxSeal>
              )}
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
