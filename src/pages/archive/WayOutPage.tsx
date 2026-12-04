import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AtmosphereLayer,
  BloodDripsTop,
  CornerSigil,
  EyeTriangle,
} from '../../components/archive/Atmosphere'
import { DoorCover } from '../../components/archive/Doors/DoorCover'
import { PageHeading } from '../../components/archive/PageShell/PageHeading'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import { TRIAL_DOORS, TRIAL_HUB_COPY, TRIAL_UI_COPY } from '../../content/archive/trials'
import { boundContent } from '../../content/signup'
import { isBound } from '../../features/registration/storage'
import type { TrialId } from '../../content/archive/trials'
import { usePageMeta } from '../../features/archive/usePageMeta'
import { archivePath } from '../../features/archive/routes'
import { hasProgress } from '../../features/archive/progress'
import type { ArchiveRouteKey } from '../../features/archive/routes'
import './WayOutPage.css'

const ROUTES: Record<TrialId, ArchiveRouteKey> = {
  lucia: 'trial-lucia',
  martha: 'trial-martha',
  investigator: 'trial-investigator',
}

function Foxglove() {
  return (
    <svg className="am-wayout__foxglove" viewBox="0 0 60 90" aria-hidden="true" focusable="false">
      <path d="M30 88 C28 60 32 40 30 8" fill="none" stroke="#4a5d3a" strokeWidth="2" />
      <path d="M30 70 C16 66 8 56 6 48 C18 50 26 58 30 70Z" fill="#5d7348" />
      {[
        [30, 14, 6],
        [24, 28, 8],
        [37, 36, 9],
        [24, 50, 10],
        [37, 58, 10],
      ].map(([cx, cy, r]) => (
        <g key={`${cx}-${cy}`}>
          <ellipse cx={cx} cy={cy} rx={r} ry={(r ?? 0) * 1.25} fill="#a8508a" />
          <ellipse cx={cx} cy={(cy ?? 0) + 2} rx={(r ?? 0) * 0.5} ry={(r ?? 0) * 0.6} fill="#f3dcec" />
        </g>
      ))}
    </svg>
  )
}

/**
 * Jagged scratches over Lucia's door once the player is bound. The note sits on
 * top of them so it stays readable. Decoration only.
 */
function Scratches() {
  return (
    <svg className="am-wayout__scratches" viewBox="0 0 200 160" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M6 18 L48 52 L30 58 L96 112 L84 118 L150 150" />
      <path d="M190 12 L142 48 L158 54 L92 104 L106 110 L40 152" />
      <path d="M12 84 L70 78 L66 88 L134 80 L130 90 L192 82" />
      <path d="M60 6 L74 40 L66 42 L88 86" />
    </svg>
  )
}

export default function WayOutPage() {
  usePageMeta(TRIAL_HUB_COPY.metaTitle, TRIAL_HUB_COPY.metaDescription)
  // Bound: Lucia's door is scratched through and cannot be opened again.
  const [bound] = useState(isBound)
  // After winning Martha's or the investigator's game, the Mirror Room stays one click away.
  const [won] = useState(() => hasProgress('trialWon'))

  return (
    <PageShell>
      <section className="am-wayout am-atmo-host">
        <AtmosphereLayer>
          <BloodDripsTop seed={29} count={6} opacity={0.35} />
          <CornerSigil corner="br" opacity={0.18} />
        </AtmosphereLayer>
        <PageHeading eyebrow={TRIAL_HUB_COPY.eyebrow} title={TRIAL_HUB_COPY.title}>
          {TRIAL_HUB_COPY.intro}
        </PageHeading>
        <p className="am-wayout__rules">{TRIAL_HUB_COPY.rules}</p>
        <ul className="am-wayout__grid" aria-label={TRIAL_HUB_COPY.doorsLabel}>
          {TRIAL_DOORS.map((door) => (
            <li key={door.id} className="am-wayout__item">
              {door.id === 'lucia' && bound ? (
                <div className="am-wayout__door am-wayout__door--lucia am-wayout__door--scratched">
                  <span className="am-wayout__number">{door.number}</span>
                  <Foxglove />
                  <span className="am-wayout__label am-wayout__label--lucia">{door.title}</span>
                  <Scratches />
                  <span className="am-wayout__scratched-note">{boundContent.luciaScratched}</span>
                </div>
              ) : (
              <Link
                to={archivePath(ROUTES[door.id])}
                aria-label={door.number}
                className={`am-wayout__door am-wayout__door--${door.id} am-atmo-host`}
              >
                <DoorCover door={door} />
                <AtmosphereLayer>
                  <EyeTriangle className="am-atmo-watermark am-atmo-watermark--center" opacity={0.1} />
                </AtmosphereLayer>
              </Link>
              )}
            </li>
          ))}
        </ul>
        {won && (
          <div className="am-wayout__mirror">
            <Link className="am-wayout__mirror-link" to={archivePath('mirror-room')}>
              {TRIAL_UI_COPY.mirrorLink}
            </Link>
          </div>
        )}
      </section>
    </PageShell>
  )
}
