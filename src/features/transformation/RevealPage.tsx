import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'
import '../../styles/antimeridian.css'
import { SoundToggleLight } from '../../components/SoundToggleLight/SoundToggleLight'
import { Logo } from '../../components/Logo/Logo'
import { MemberProvider } from '../../components/archive/Member/MemberContext'
import { MembershipCard } from '../../components/archive/Member/MembershipCard'
import { ProcessingInitiation } from '../../components/archive/PentagramLoader'
import { revealContent as copy, signupUi } from '../../content/signup'
import { speechContent } from '../../content/speech'
import { useSpeakOnce } from '../speech/useSpeakOnce'
import { archivePath } from '../archive/routes'
import { crossfadeChoirs } from '../archive/audio/loopManager'
import { FLIP_STING_SRC, playClip } from '../archive/audio/playClip'
import { useSound } from '../archive/audio/SoundContext'
import { firstNameOf, isJoined, readAnswers, readFullName, readJoinedAt } from '../registration/storage'
import { AcceptCross } from './AcceptCross'
import { buildRevealLines } from './revealLines'
import { useAbsenceTitle } from './useAbsenceTitle'
import '../../pages/archive/MembershipPage.css'
import './RevealPage.css'

type Stage = 'cross' | 'draining' | 'processing' | 'lines' | 'card'

export default function RevealPage() {
  if (!isJoined()) {
    return <Navigate replace to="/join" state={{ notice: signupUi.joinRequiredNote }} />
  }
  return <Reveal />
}

function Reveal() {
  const reduceMotion = useReducedMotion() ?? false
  const [fullName] = useState(() => readFullName() ?? copy.unrecordedName)
  const [joinedAt] = useState(() => readJoinedAt())
  const firstName = firstNameOf(fullName) || copy.unrecordedName
  const lines = useMemo(() => buildRevealLines(firstName, readAnswers()), [firstName])

  const [stage, setStage] = useState<Stage>('cross')
  const [visibleLines, setVisibleLines] = useState(0)
  const enterRef = useRef<HTMLAnchorElement>(null)

  const afterReveal = stage === 'lines' || stage === 'card'
  useAbsenceTitle(firstName, afterReveal)

  // Flip_Sting once, and the light choir gives way to the anti choir over 2s.
  const { canPlay } = useSound()
  const stingPlayedRef = useRef(false)
  useEffect(() => {
    if (stage !== 'draining' || stingPlayedRef.current) return
    stingPlayedRef.current = true
    if (!canPlay) return
    playClip(FLIP_STING_SRC)
    crossfadeChoirs(2000)
  }, [stage, canPlay])

  // The cross turns and the colours drain; then the loader takes over.
  useEffect(() => {
    if (stage !== 'draining') return undefined
    const id = window.setTimeout(() => setStage('processing'), copy.timing.drainMs)
    return () => window.clearTimeout(id)
  }, [stage])

  // Lines appear one by one, then the membership card.
  useEffect(() => {
    if (stage !== 'lines') return undefined
    const timers: number[] = []
    lines.forEach((_, index) => {
      timers.push(window.setTimeout(() => setVisibleLines(index + 1), index * copy.timing.lineGapMs))
    })
    timers.push(
      window.setTimeout(
        () => setStage('card'),
        (lines.length - 1) * copy.timing.lineGapMs + copy.timing.cardDelayMs,
      ),
    )
    return () => timers.forEach((id) => window.clearTimeout(id))
  }, [stage, lines])

  // "Welcome home, {First_Name}." is spoken at the card stage. The same words
  // open the last reveal line on screen (copy.welcomeLine).
  const spokenLine = speechContent.welcomeHome(firstName)
  useSpeakOnce(stage === 'card' ? spokenLine : null, { enabled: canPlay })

  useEffect(() => {
    if (stage === 'card') enterRef.current?.focus()
  }, [stage])

  const flipped = stage !== 'cross'
  const drained = flipped

  return (
    <main
      id="main-content"
      className="reveal"
      data-stage={stage}
      data-drained={drained}
      data-motion={reduceMotion ? 'reduced' : 'full'}
    >
      <SoundToggleLight />
      <div className="reveal__bg" aria-hidden="true" />
      <div className="reveal__wash reveal__wash--warm" aria-hidden="true" />
      <div className="reveal__wash reveal__wash--cold" aria-hidden="true" />

      {(stage === 'cross' || stage === 'draining') && (
        <section className="reveal__intro" aria-labelledby="reveal-heading">
          <span className={flipped && !reduceMotion ? 'reveal__logo reveal__logo--flip' : 'reveal__logo'}>
            <Logo size={64} color="currentColor" inverted={flipped} />
          </span>
          <h1 id="reveal-heading" className="reveal__heading">
            {copy.heading}
          </h1>
          <button
            type="button"
            className="reveal__accept"
            onClick={() => setStage('draining')}
            disabled={stage === 'draining'}
          >
            <AcceptCross flipped={flipped} reduceMotion={reduceMotion} />
            <span className="reveal__accept-label">{copy.acceptLabel}</span>
          </button>
          <p className="reveal__hint">{copy.acceptHint}</p>
        </section>
      )}

      {stage === 'processing' && (
        <div className="reveal__processing am-root">
          <ProcessingInitiation onDone={() => setStage('lines')} />
        </div>
      )}

      {afterReveal && (
        <div className="reveal__after am-root">
          <div className="reveal__lines" aria-live="polite">
            {lines.slice(0, visibleLines).map((line, index) => (
              <p
                key={line}
                className={index === lines.length - 1 ? 'reveal__line reveal__line--last' : 'reveal__line'}
              >
                {line}
              </p>
            ))}
          </div>
          {stage === 'card' && (
            <div className="reveal__card">
              <MemberProvider seedName={fullName} seedJoinedAt={joinedAt}>
                <MembershipCard shownName={fullName} fullName={fullName} stamped />
              </MemberProvider>
              <Link ref={enterRef} to={archivePath('home')} className="am-btn-rite reveal__enter">
                {copy.enterLabel}
              </Link>
            </div>
          )}
        </div>
      )}
    </main>
  )
}
