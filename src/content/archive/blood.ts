/** Blood placement presets. Every placement has a distinct rotation and scale (R1.5). */

export type BloodKind = 'drips-top' | 'splatter-1' | 'splatter-2' | 'splatter-3' | 'smear'

export const BLOOD_SRC: Readonly<Record<BloodKind, string>> = {
  'drips-top': '/images/blood/blood-drips-top.webp',
  'splatter-1': '/images/blood/blood-splatter-1.webp',
  'splatter-2': '/images/blood/blood-splatter-2.webp',
  'splatter-3': '/images/blood/blood-splatter-3.webp',
  smear: '/images/blood/blood-smear.webp',
}

export type BloodPosition = 'tl' | 'tr' | 'bl' | 'br' | 'edge-right'

export interface BloodPlacement {
  readonly kind: BloodKind
  /** Position class suffix, applied as `am-blood--<position>`. Drips sit along the top edge and need none. */
  readonly position?: BloodPosition
  readonly rotate: number
  readonly scale: number
}

export const BLOOD_PRESETS = {
  motto: [{ kind: 'drips-top', rotate: 0, scale: 1 }],
  lucia: [
    { kind: 'drips-top', rotate: 0, scale: 1.05 },
    { kind: 'splatter-1', position: 'tr', rotate: 18, scale: 1.2 },
    { kind: 'splatter-3', position: 'br', rotate: -32, scale: 0.9 },
    { kind: 'smear', position: 'edge-right', rotate: 74, scale: 1.1 },
  ],
  investigator: [
    { kind: 'splatter-2', position: 'tr', rotate: -14, scale: 0.85 },
    { kind: 'smear', position: 'edge-right', rotate: 96, scale: 0.75 },
  ],
  martha: [],
  ledger: [{ kind: 'splatter-1', position: 'tr', rotate: 24, scale: 0.8 }],
  register: [{ kind: 'splatter-2', position: 'bl', rotate: -48, scale: 0.7 }],
  initiation: [{ kind: 'splatter-3', position: 'br', rotate: 142, scale: 0.65 }],
  gazette1931: [{ kind: 'smear', position: 'tl', rotate: 58, scale: 0.6 }],
  gazette1984: [{ kind: 'splatter-1', position: 'br', rotate: -112, scale: 0.55 }],
} as const satisfies Readonly<Record<string, readonly BloodPlacement[]>>

export type BloodPresetName = keyof typeof BLOOD_PRESETS
