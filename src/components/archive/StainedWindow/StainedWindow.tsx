import { useMemo } from 'react'
import { PANELS } from '../../../content/archive/panels'
import {
  WINDOW_IMAGE,
  WINDOW_IMAGES,
  WINDOW_SHARDS,
  shardImage,
} from '../../../content/archive/windowShards'
import { cx } from '../../../features/archive/cx'
import { windowProgress } from '../../../features/archive/rules/shatteredWindow'
import './StainedWindow.css'

export interface StainedWindowProps {
  /** Ids of the panels whose shards have been recovered. */
  found: ReadonlySet<string>
  /** True once all six panels are back; the window crossfades to the light. */
  restored: boolean
  className?: string
}

export function StainedWindow({ found, restored, className }: StainedWindowProps) {
  const { recovered, total } = useMemo(() => windowProgress(found), [found])
  const names = PANELS.map((p) => p.name).join(', ')
  const label = restored
    ? `The window, whole again, with light pouring through. ${recovered} of ${total} panels restored.`
    : `A shattered Gothic window of six tall empty panels: ${names}. ${recovered} of ${total} panels restored.`

  return (
    <div
      className={cx('am-sw', className)}
      role="img"
      aria-label={label}
      data-restored={restored}
      style={{ aspectRatio: `${WINDOW_IMAGE.width} / ${WINDOW_IMAGE.height}` }}
    >
      <img
        className="am-sw__img"
        src={WINDOW_IMAGES.shattered}
        alt=""
        aria-hidden="true"
        width={WINDOW_IMAGE.width}
        height={WINDOW_IMAGE.height}
        decoding="async"
      />
      {PANELS.map(({ id }) => {
        const p = WINDOW_SHARDS[id]
        return (
          <img
            key={id}
            className="am-sw__shard"
            data-shard={id}
            data-on={found.has(id)}
            src={shardImage(id)}
            alt=""
            aria-hidden="true"
            width={WINDOW_IMAGE.width * (p.width / 100)}
            height={WINDOW_IMAGE.height * (p.height / 100)}
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${p.width}%`,
              height: `${p.height}%`,
            }}
          />
        )
      })}
      <img
        className="am-sw__img am-sw__light"
        data-on={restored}
        src={WINDOW_IMAGES.light}
        alt=""
        aria-hidden="true"
        width={WINDOW_IMAGE.width}
        height={WINDOW_IMAGE.height}
        decoding="async"
      />
    </div>
  )
}
