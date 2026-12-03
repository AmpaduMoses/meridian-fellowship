import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useMember } from '../../components/archive/Member/MemberContext'
import { MembershipCard } from '../../components/archive/Member/MembershipCard'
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
  const { canPlay: soundOn } = useSound()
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

        <MembershipCard
          shownName={shownName}
          fullName={cardName}
          typing={stage === 'typing'}
          stamped={stage === 'stamped'}
        />
      </section>
    </PageShell>
  )
}
