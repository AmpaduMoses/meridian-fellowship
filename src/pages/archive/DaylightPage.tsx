import { useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import { HelpLines, RealCases } from '../../components/archive/RealCases/RealCases'
import {
  DAYLIGHT_TIMING,
  WARNING_SIGNS,
  boundDaylightContent,
  daylightContent,
} from '../../content/archive/daylight'
import { JUMPSCARE_TIMING } from '../../content/archive/jumpscare'
import { CHURCH_HOME } from '../../content/archive/lore'
import { JumpscareOverlay } from '../../features/jumpscare/JumpscareOverlay'
import { archivePath } from '../../features/archive/routes'
import { usePageMeta } from '../../features/archive/usePageMeta'
import { isBound } from '../../features/registration/storage'
import { endRunAfterEscape } from '../../features/state/gameState'
import { StartOver } from '../../features/state/StartOver'
import './DaylightPage.css'

interface RevealProps {
  children: ReactNode
  /** When true, show immediately with no observer (Reduced_Motion). */
  still: boolean
}

/** Fades a block in once, the first time it scrolls into view. */
function Reveal({ children, still }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element || still || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setSeen(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [still])

  const visible = still || seen || typeof IntersectionObserver === 'undefined'
  return (
    <div ref={ref} className="am-daylight__reveal" data-visible={visible}>
      {children}
    </div>
  )
}

/** Simple line icons, one per warning sign. Decorative only. */
const SIGN_ICON_PATHS: readonly ReactNode[] = [
  // Heart: too much love, too fast.
  <path key="heart" d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />,
  // Two people drifting apart: cut off.
  <g key="apart">
    <circle cx="6" cy="8" r="2.5" />
    <circle cx="18" cy="8" r="2.5" />
    <path d="M2 19c0-2.5 1.8-4.5 4-4.5M22 19c0-2.5-1.8-4.5-4-4.5" />
  </g>,
  // A single figure above the crowd: one leader who can't be questioned.
  <g key="leader">
    <circle cx="12" cy="7" r="3" />
    <path d="M6 20c0-3.5 2.7-6 6-6s6 2.5 6 6M12 1.5v1" />
  </g>,
  // Padlock: secrets.
  <g key="lock">
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </g>,
  // Door ajar: leaving becomes frightening.
  <g key="door">
    <path d="M6 21V4h9v17M3 21h18" />
    <path d="M12 12h.01" />
  </g>,
]

function SignIcon({ index }: { index: number }) {
  return (
    <svg
      className="am-daylight__icon"
      viewBox="0 0 24 24"
      width="32"
      height="32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {SIGN_ICON_PATHS[index % SIGN_ICON_PATHS.length]}
    </svg>
  )
}

type LeaveStage = 'idle' | 'white' | 'hold' | 'image' | 'black'

export default function DaylightPage() {
  const [bound] = useState(isBound)
  const copy = bound ? { ...daylightContent, ...boundDaylightContent } : daylightContent
  usePageMeta(copy.meta.title, copy.meta.description)
  const navigate = useNavigate()
  const still = useReducedMotion() ?? false
  const [entered, setEntered] = useState(false)
  const [stage, setStage] = useState<LeaveStage>('idle')
  const leaving = stage !== 'idle'
  const timer = useRef<number | undefined>(undefined)

  // Dark cover to ivory cross-fade on mount.
  useEffect(() => {
    if (still) return
    let inner = 0
    const outer = window.requestAnimationFrame(() => {
      inner = window.requestAnimationFrame(() => setEntered(true))
    })
    return () => {
      window.cancelAnimationFrame(outer)
      window.cancelAnimationFrame(inner)
    }
  }, [still])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  // You got out: the run ends here and the church homepage starts clean.
  const goHome = useCallback(() => {
    endRunAfterEscape()
    void navigate(CHURCH_HOME, { state: { showFinalLine: true } })
  }, [navigate])

  // white (fade) -> hold -> image -> black -> homepage.
  const toMorning = useCallback(() => {
    if (stage !== 'idle') return
    setStage('white')
    timer.current = window.setTimeout(() => {
      setStage('hold')
      timer.current = window.setTimeout(() => setStage('image'), JUMPSCARE_TIMING.whiteHoldMs)
    }, JUMPSCARE_TIMING.whiteFadeMs)
  }, [stage])

  const onImageDone = useCallback(() => {
    setStage('black')
    timer.current = window.setTimeout(goHome, JUMPSCARE_TIMING.blackMs)
  }, [goHome])

  return (
    <PageShell morning>
      <article className="am-daylight">
        <p className="am-daylight__eyebrow">{copy.eyebrow}</p>
        <h1 className="am-daylight__title">{copy.title}</h1>
        <div className="am-daylight__body">
          {copy.introParagraphs.map((text) => (
            <Reveal key={text} still={still}>
              <p>{text}</p>
            </Reveal>
          ))}
          <Reveal still={still}>
            <h2 className="am-daylight__heading">{copy.warningSignsHeading}</h2>
          </Reveal>
          <ol className="am-daylight__signs">
            {WARNING_SIGNS.map((sign, index) => (
              <li key={sign.title} className="am-daylight__sign-item">
                <Reveal still={still}>
                  <div className="am-daylight__sign">
                    <span className="am-daylight__badge" aria-hidden="true">
                      {index + 1}
                    </span>
                    <div className="am-daylight__sign-text">
                      <h3>{sign.title}</h3>
                      <p>{sign.line}</p>
                    </div>
                    <SignIcon index={index} />
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal still={still}>
            <RealCases />
          </Reveal>
          <Reveal still={still}>
            <HelpLines />
          </Reveal>
          <Reveal still={still}>
            <p>{copy.closing}</p>
          </Reveal>
          <Reveal still={still}>
            <p className="am-daylight__be">{copy.beThatPerson}</p>
          </Reveal>
          <Reveal still={still}>
            <p className="am-daylight__note">{copy.crossNote}</p>
          </Reveal>
        </div>
        <div className="am-daylight__actions">
          {bound ? (
            <>
              <Link to={archivePath('way-out')} className="am-daylight__button">
                {boundDaylightContent.tryAnotherDoorLabel}
              </Link>
              <Link to={CHURCH_HOME} className="am-daylight__button">
                {boundDaylightContent.backToChurchLabel}
              </Link>
            </>
          ) : (
            <button type="button" className="am-daylight__button" onClick={toMorning} disabled={leaving}>
              {daylightContent.toMorningLabel}
            </button>
          )}
        </div>
        <StartOver className="am-daylight__start-over" />
      </article>
      {bound ? null : (
        <>
      {!still && (
        <div
          aria-hidden="true"
          className="am-daylight__cover"
          data-entered={entered}
          style={{ transitionDuration: `${DAYLIGHT_TIMING.coverFadeMs}ms` }}
        />
      )}
      <div
        aria-hidden="true"
        className="am-daylight__white"
        data-on={stage === 'white' || stage === 'hold' || stage === 'image'}
        style={{ transitionDuration: `${JUMPSCARE_TIMING.whiteFadeMs}ms` }}
      />
      {stage === 'image' && <JumpscareOverlay reduceMotion={still} onDone={onImageDone} />}
      {stage === 'black' && <div aria-hidden="true" className="am-daylight__black" />}
        </>
      )}
    </PageShell>
  )
}
