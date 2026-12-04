import { useEffect, useRef } from 'react'
import { SPEECH_VOICE } from '../../content/speech'
import { duckLoops } from '../archive/audio/loopManager'
import { safeSession } from '../storage/safeStorage'

const SPOKEN_KEY_PREFIX = 'meridian.spoken.'

const MALE_HINT =
  /\b(male|david|daniel|alex|fred|george|mark|james|guy|ryan|thomas|oliver|arthur|reed|rocko|aaron)\b/i
const FEMALE_HINT = /\b(female|woman|samantha|susan|zira|hazel|karen|moira|fiona|victoria|serena|kate|tessa)\b/i

type VoiceLike = Pick<SpeechSynthesisVoice, 'name' | 'lang' | 'voiceURI'>

function isEnglish(voice: VoiceLike): boolean {
  return voice.lang.toLowerCase().replace('_', '-').startsWith('en')
}

function isMale(voice: VoiceLike): boolean {
  const label = `${voice.name} ${voice.voiceURI}`
  return MALE_HINT.test(label) && !FEMALE_HINT.test(label)
}

/** Pure. English male voice first, then any English voice, then null. */
export function pickVoice<T extends VoiceLike>(voices: readonly T[]): T | null {
  const english = voices.filter(isEnglish)
  return english.find(isMale) ?? english[0] ?? null
}

/**
 * Speaks `line` once per mount and once per session, quietly and slowly.
 * Cancels on unmount or when `enabled` turns false. Skips silently when
 * speechSynthesis is missing or no voice list arrives within 1.5 seconds.
 */
export function useSpeakOnce(line: string | null, opts: { enabled: boolean }): void {
  const { enabled } = opts
  const spokenThisMount = useRef(false)

  useEffect(() => {
    if (line === null || !enabled) return
    if (typeof window === 'undefined' || typeof window.speechSynthesis === 'undefined') return
    if (typeof SpeechSynthesisUtterance === 'undefined') return
    if (spokenThisMount.current) return

    const key = SPOKEN_KEY_PREFIX + line
    if (safeSession.get(key) === '1') return

    const synth = window.speechSynthesis
    let timer: ReturnType<typeof setTimeout> | undefined
    let started = false
    let finished = false
    let disposed = false

    const speak = (): boolean => {
      if (started || disposed) return true
      const voices = synth.getVoices()
      if (voices.length === 0) return false
      const voice = pickVoice(voices)
      if (voice === null) {
        started = true
        return true
      }
      started = true
      spokenThisMount.current = true
      safeSession.set(key, '1')
      try {
        const utterance = new SpeechSynthesisUtterance(line)
        utterance.voice = voice
        utterance.lang = voice.lang
        utterance.rate = SPEECH_VOICE.rate
        utterance.pitch = SPEECH_VOICE.pitch
        utterance.volume = SPEECH_VOICE.volume
        const done = (): void => {
          finished = true
          duckLoops(false)
        }
        utterance.onend = done
        utterance.onerror = done
        // The music dips while he speaks, so the name is heard clearly.
        duckLoops(true)
        synth.speak(utterance)
      } catch {
        finished = true
        duckLoops(false)
      }
      return true
    }

    const onVoices = (): void => {
      if (speak()) cleanupWait()
    }

    function cleanupWait(): void {
      if (timer !== undefined) clearTimeout(timer)
      timer = undefined
      synth.removeEventListener?.('voiceschanged', onVoices)
    }

    if (!speak()) {
      synth.addEventListener?.('voiceschanged', onVoices)
      timer = setTimeout(cleanupWait, SPEECH_VOICE.voiceWaitMs)
    }

    return () => {
      disposed = true
      cleanupWait()
      if (started && !finished) {
        duckLoops(false)
        try {
          synth.cancel()
        } catch {
          /* nothing to cancel */
        }
        // Interrupted before it finished: allow a later mount to speak it.
        spokenThisMount.current = false
        safeSession.remove(key)
      }
    }
  }, [line, enabled])
}
