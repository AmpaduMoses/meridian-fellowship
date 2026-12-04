import { useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { JoinedLine } from '../../components/archive/Member/JoinedLine'
import { nameLength } from '../../components/archive/Member/nameLength'
import { useMember } from '../../components/archive/Member/MemberContext'
import { GoldRule, Sigil, WaxSeal } from '../../components/archive/Ornaments'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import { CHURCH_HOME } from '../../content/archive/lore'
import { keptContent as copy } from '../../content/archive/kept'
import { boundContent } from '../../content/signup'
import { speechContent } from '../../content/speech'
import { useSound } from '../../features/archive/audio/SoundContext'
import { UNRECORDED_NAME } from '../../features/archive/rules/member'
import { removeProgress } from '../../features/archive/progress'
import { usePageMeta } from '../../features/archive/usePageMeta'
import { firstNameOf, setBound } from '../../features/registration/storage'
import { useSpeakOnce } from '../../features/speech/useSpeakOnce'
import { StartOver } from '../../features/state/StartOver'
import './KeptPage.css'

export default function KeptPage() {
  usePageMeta(copy.meta.title, copy.meta.description)
  const { fullName } = useMember()
  const navigate = useNavigate()
  const still = useReducedMotion() ?? false
  const [leaving, setLeaving] = useState(false)
  const { canPlay } = useSound()
  const firstName = firstNameOf(fullName)
  const spokenLine = firstName === '' ? null : speechContent.oneOfUs(firstName)
  useSpeakOnce(spokenLine, { enabled: canPlay })
  const fadeTimer = useRef<number | undefined>(undefined)

  // The player is bound until they pass the Mirror Room. Being kept replaces an earlier escape.
  useEffect(() => {
    setBound(true)
    removeProgress('mirrorPassed')
  }, [])

  // Fade to white, then land on the light homepage. Reduced motion skips the fade.
  const leave = useCallback(() => {
    if (leaving) return
    if (still) {
      void navigate(CHURCH_HOME)
      return
    }
    setLeaving(true)
    fadeTimer.current = window.setTimeout(() => void navigate(CHURCH_HOME), boundContent.fadeMs)
  }, [leaving, still, navigate])

  // After 10 seconds the player is returned to their seat without asking.
  const leaveRef = useRef(leave)
  useEffect(() => {
    leaveRef.current = leave
  }, [leave])
  useEffect(() => {
    const id = window.setTimeout(() => leaveRef.current(), boundContent.autoReturnMs)
    return () => window.clearTimeout(id)
  }, [])
  useEffect(() => () => window.clearTimeout(fadeTimer.current), [])

  return (
    <PageShell>
      <section className="am-kept">
        <article className="am-paper am-kept__paper">
          <div className="am-kept__border">
            <Sigil className="am-kept__sigil" />
            <p className="am-kept__label am-kept__org">{copy.organisation}</p>
            <h1 className="am-kept__title am-engraved-sm">{copy.title}</h1>
            <GoldRule className="am-kept__rule" />
            <p className="am-kept__label am-kept__awarded">{copy.awardedTo}</p>
            <p className="am-kept__name" data-length={nameLength(fullName || '')}>
              {fullName || UNRECORDED_NAME}
            </p>
            <p className="am-kept__label am-kept__number">{copy.memberNumber}</p>
            <p className="am-kept__thanks">
              {copy.thanks} <span className="am-kept__bound">{copy.bound}</span>
            </p>
            {spokenLine !== null && <p className="am-kept__thanks am-kept__spoken">{spokenLine}</p>}
            <JoinedLine className="am-kept__joined" />
            <div className="am-kept__footer">
              <p className="am-lucia-script">{copy.receivedBy}</p>
              <WaxSeal className="am-kept__seal">
                <span className="am-kept__seal-text">{copy.sealText}</span>
              </WaxSeal>
            </div>
          </div>
        </article>
        <button type="button" className="am-btn-rite am-kept__return" onClick={leave} disabled={leaving}>
          {copy.returnLabel}
        </button>
        <StartOver className="am-kept__start-over" />
      </section>
      {!still && (
        <div
          aria-hidden="true"
          className="am-kept__white"
          data-on={leaving}
          style={{ transitionDuration: `${boundContent.fadeMs}ms` }}
        />
      )}
    </PageShell>
  )
}
