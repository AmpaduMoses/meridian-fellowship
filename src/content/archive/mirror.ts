/**
 * Mirror Room (File VIII) copy and the four light positions.
 * Derived from lovable-reference/src/routes/mirror-room.tsx.
 */
import type { Touch } from '../../features/archive/rules/mirrorRite'

export interface MirrorLight {
  readonly touch: Touch
  readonly label: string
  /** Vertical position inside the mirror glass, as a CSS percentage. */
  readonly top: string
  /** Horizontal position inside the mirror glass, as a CSS percentage. */
  readonly left: string
}

/** Four lights forming a cross inside the glass. */
export const LIGHTS: readonly MirrorLight[] = [
  { touch: 'forehead', label: 'Forehead', top: '20%', left: '50%' },
  { touch: 'left', label: 'Left', top: '40%', left: '27%' },
  { touch: 'right', label: 'Right', top: '40%', left: '73%' },
  { touch: 'chest', label: 'Chest', top: '76%', left: '50%' },
]

export const MIRROR_HEADING = {
  eyebrow: 'Final test',
  title: 'The Mirror Room',
  intro: 'Make the sign of the cross, the true way.',
} as const

export const MIRROR_COPY = {
  /** Page meta description. */
  description:
    'File VIII. An oval antique mirror, and four points of light in the shape of a cross.',
  /** Accessible name of the group holding the four lights. */
  groupLabel: 'An oval antique mirror holding four points of light arranged as a cross',
  /** Order hint shown under the mirror. */
  order: 'Forehead, chest, left shoulder, right shoulder.',
  /** Shown beside the camera option so the click path is always visible. */
  noCamera: 'No camera? Touch the four lights.',
  /** Small link that unlocks the four lights for players without a camera. */
  noCameraLink: "I don't have a camera",
  /** Hint shown while the lights are locked and the camera is the way in. */
  cameraFirst: 'Press Begin. The lights answer when the camera sees your hand.',
  /** Live-region text after four touches that match neither ending. */
  nothingAnswers: 'Nothing answers. That was not a sign.',
  /** Visible label for the reset control. */
  reset: 'Start again',
  /** Instruction line shown above the mirror. */
  instruction: 'Touch your forehead, your chest, your left shoulder, then your right.',
  /** Control in click mode that switches to the camera and starts it. */
  useCamera: 'Use my camera after all',
} as const

/** Live-region progress text, e.g. "2 of 4". */
export function touchProgress(count: number): string {
  return `${count} of 4`
}

/** Self-hosted MediaPipe assets, served from the app's own origin (Requirement 37.4). */
export const MEDIAPIPE_WASM_PATH = '/mediapipe/wasm'
export const MEDIAPIPE_MODEL_PATH = '/mediapipe/hand_landmarker.task'
export const MEDIAPIPE_POSE_MODEL_PATH = '/mediapipe/pose_landmarker_lite.task'

/** Shown when a touch is not the next one in the true order; the sequence restarts. */
export const MIRROR_BEGIN_AGAIN = 'Begin again, as it was given.'

/** Copy for the optional webcam sign of the cross (Requirement 37). */
export const CAMERA_COPY = {
  /** Button that starts the camera check. Nothing is requested before it is pressed. */
  begin: 'Begin',
  /** Button shown while the camera runs. */
  stop: 'Stop camera',
  /** One line telling the player what to do. */
  guide: 'Make the sign of the cross, slowly, in front of the mirror.',
  /** Shown under Begin before the camera starts: the conditions hand tracking needs. */
  tips: "Works best in good light, about an arm's length from the screen, with your head and both shoulders in view. Be the only one in the picture, with a plain wall behind you if you can. Point with one finger and move slowly.",
  /** Status text while the camera runs. */
  status: 'Camera on. Nothing is recorded or sent.',
  /** Label of the pentagram loader while the hand tracker loads. */
  loading: 'Loading the mirror',
  /** Accessible label of the video preview. */
  previewLabel: 'Live camera preview, shown only on this device',
  /** Polite live-region messages for each failure. Each points back to the four lights. */
  fallback: {
    denied: 'The camera was not allowed. Touch the four lights instead.',
    unsupported: 'No camera was found. Touch the four lights instead.',
    loadFailed: 'The camera check could not start. Touch the four lights instead.',
    noHand: 'No hand can be seen. Raise your hand into view, or touch the four lights instead.',
  },
} as const
