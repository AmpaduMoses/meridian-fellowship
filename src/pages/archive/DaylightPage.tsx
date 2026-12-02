import { useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import { DAYLIGHT_TIMING, WARNING_SIGNS, daylightContent as copy } from '../../content/archive/daylight'
import { CHURCH_HOME } from '../../content/archive/lore'
import { usePageMeta } from '../../features/archive/usePageMeta'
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

export default function DaylightPage() {
  usePageMeta(copy.meta.title, copy.meta.description)
  const navigate = useNavigate()
  const still = useReducedMotion() ?? false
  const [entered, setEntered] = useState(false)
  const [leaving, setLeaving] = useState(false)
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

  const toMorning = useCallback(() => {
    if (leaving) return
    if (still) {
      navigate(CHURCH_HOME)
      return
    }
    setLeaving(true)
    timer.current = window.setTimeout(() => navigate(CHURCH_HOME), DAYLIGHT_TIMING.toMorningFadeMs)
  }, [leaving, still, navigate])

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
          <div className="am-daylight__signs">
            {WARNING_SIGNS.map((sign) => (
              <Reveal key={sign.title} still={still}>
                <section className="am-daylight__sign">
                  <h3>{sign.title}</h3>
                  <p>{sign.line}</p>
                </section>
              </Reveal>
            ))}
          </div>
          <Reveal still={still}>
            <aside className="am-daylight__callout">
              <p>{copy.callout}</p>
            </aside>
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
          <button type="button" className="am-daylight__button" onClick={toMorning} disabled={leaving}>
            {copy.toMorningLabel}
          </button>
        </div>
      </article>
      {!still && (
        <>
          <div
            aria-hidden="true"
            className="am-daylight__cover"
            data-entered={entered}
            style={{ transitionDuration: `${DAYLIGHT_TIMING.coverFadeMs}ms` }}
          />
          <div
            aria-hidden="true"
            className="am-daylight__white"
            data-on={leaving}
            style={{ transitionDuration: `${DAYLIGHT_TIMING.toMorningFadeMs}ms` }}
          />
        </>
      )}
    </PageShell>
  )
}
