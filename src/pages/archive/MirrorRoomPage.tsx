import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MirrorCamera } from '../../components/archive/MirrorCamera/MirrorCamera'
import { PageHeading } from '../../components/archive/PageShell/PageHeading'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import {
  LIGHTS,
  MIRROR_COPY,
  MIRROR_HEADING,
  touchProgress,
} from '../../content/archive/mirror'
import { setProgress } from '../../features/archive/progress'
import { archivePath } from '../../features/archive/routes'
import type { Touch } from '../../features/archive/rules/mirrorRite'
import { useMirrorTouches } from '../../features/archive/useMirrorTouches'
import { usePageMeta } from '../../features/archive/usePageMeta'
import { setBound } from '../../features/registration/storage'
import './MirrorRoomPage.css'

export default function MirrorRoomPage() {
  usePageMeta(MIRROR_HEADING.title, MIRROR_COPY.description)
  const navigate = useNavigate()
  // addTouch is the single entry point; a MirrorCamera appends through it too.
  const { touches, outcome, addTouch, setSequence, reset } = useMirrorTouches()
  // Camera first: the lights are locked until the camera fails or the player opts out.
  const [manual, setManual] = useState(false)
  const [preview, setPreview] = useState<readonly Touch[]>([])
  const unlock = useCallback(() => setManual(true), [])
  const resetAll = useCallback(() => {
    setPreview([])
    reset()
  }, [reset])
  const shown = touches.length > 0 ? touches : preview

  useEffect(() => {
    if (outcome === 'daylight') {
      setProgress('mirrorPassed')
      setBound(false)
      void navigate(archivePath('daylight'))
    } else if (outcome === 'kept') {
      setProgress('riteDone')
      void navigate(archivePath('kept'))
    }
  }, [outcome, navigate])

  let status = ''
  if (outcome === 'nothing') status = MIRROR_COPY.nothingAnswers
  else if (shown.length > 0 && outcome === 'unfinished') status = touchProgress(shown.length)

  return (
    <PageShell>
      <section className="am-mirror">
        <PageHeading eyebrow={MIRROR_HEADING.eyebrow} title={MIRROR_HEADING.title}>
          {MIRROR_HEADING.intro}
        </PageHeading>

        <div className="am-mirror__frame am-brass">
          <div className="am-mirror__inner">
            <div className="am-mirror__rim am-brass">
              <div className="am-mirror__glass" role="group" aria-label={MIRROR_COPY.groupLabel}>
                <div className="am-mirror__sheen" aria-hidden="true" />
                {LIGHTS.map((light, i) => {
                  const order = shown.indexOf(light.touch)
                  const lit = order >= 0
                  return (
                    <button
                      key={light.touch}
                      type="button"
                      className="am-mirror__light"
                      style={{ top: light.top, left: light.left }}
                      disabled={!manual}
                      aria-disabled={!manual}
                      aria-pressed={lit}
                      aria-label={lit ? `${light.label}, touch ${order + 1}` : light.label}
                      onClick={() => addTouch(light.touch)}
                    >
                      <span
                        className={`am-mirror__dot${lit ? ' is-lit' : ' am-shard'}`}
                        style={lit ? undefined : { animationDelay: `${i * 0.9}s` }}
                        aria-hidden="true"
                      />
                      <span className="am-mirror__light-label" aria-hidden="true">
                        {light.label}
                        {lit && <span className="am-mirror__order"> {'\u00B7'} {order + 1}</span>}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        <p className="am-mirror__order-hint">{MIRROR_COPY.order}</p>
        <p className="am-mirror__no-camera">
          {manual ? MIRROR_COPY.noCamera : MIRROR_COPY.cameraFirst}
        </p>
        <MirrorCamera
          onSequence={setSequence}
          complete={touches.length >= 4}
          onProgress={setPreview}
          onUnavailable={unlock}
        />
        {!manual && (
          <button type="button" className="am-mirror__reset" onClick={unlock}>
            {MIRROR_COPY.noCameraLink}
          </button>
        )}

        <p className="am-mirror__status" aria-live="polite">
          {status}
        </p>

        {touches.length > 0 && (
          <button type="button" className="am-mirror__reset" onClick={resetAll}>
            {MIRROR_COPY.reset}
          </button>
        )}
      </section>
    </PageShell>
  )
}
