import { cx } from './seed'
import {
  BLOOD_PRESETS,
  BLOOD_SRC,
  type BloodKind,
  type BloodPlacement,
  type BloodPresetName,
} from '../../../content/archive/blood'
import './Atmosphere.css'

export type { BloodKind }

export interface BloodAssetProps {
  kind: BloodKind
  /** Position class, for example `am-blood--tl`, plus any host-specific class. */
  className?: string
  /** Rotation in degrees. */
  rotate: number
  /** Uniform scale factor. */
  scale: number
}

/** Renders every placement of a named preset. The host must be `position: relative`. */
export function BloodPreset({ name }: { name: BloodPresetName }) {
  const placements: readonly BloodPlacement[] = BLOOD_PRESETS[name]
  return (
    <>
      {placements.map((p, i) => (
        <BloodAsset
          key={`${p.kind}-${i}`}
          kind={p.kind}
          className={p.position ? `am-blood--${p.position}` : undefined}
          rotate={p.rotate}
          scale={p.scale}
        />
      ))}
    </>
  )
}

/** A static, decorative blood image. Placed by CSS in margins and corners only. */
export function BloodAsset({ kind, className, rotate, scale }: BloodAssetProps) {
  return (
    <img
      className={cx('am-blood', `am-blood--${kind}`, className)}
      src={BLOOD_SRC[kind]}
      alt=""
      aria-hidden="true"
      draggable={false}
      style={{ transform: `rotate(${rotate}deg) scale(${scale})` }}
    />
  )
}
