import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { PANEL_IDS } from '../archive/rules/shatteredWindow'
import { applyGameRules, clearGameState, endRunAfterEscape, handleResetParam, staleKeys, windowRestored } from './gameState'
import type { Snapshot } from './gameState'

const ALL = JSON.stringify(PANEL_IDS)
const SOME = JSON.stringify(PANEL_IDS.slice(0, 3))
const member = { 'meridian.fullName': 'Ada Lovelace', 'meridian.playerName': 'Ada' }

/** Applies staleKeys and returns what is left. */
function settle(s: Snapshot): Snapshot {
  const drop = new Set(staleKeys(s))
  return Object.fromEntries(Object.entries(s).filter(([k]) => !drop.has(k)))
}

describe('windowRestored', () => {
  it('needs all six panels and survives bad data', () => {
    expect(windowRestored(ALL)).toBe(true)
    expect(windowRestored(SOME)).toBe(false)
    expect(windowRestored('not json')).toBe(false)
    expect(windowRestored('{"a":1}')).toBe(false)
    expect(windowRestored(undefined)).toBe(false)
  })
})

describe('staleKeys', () => {
  it('a visitor who never joined keeps no archive state, but keeps light-side choices', () => {
    const s = {
      'meridian.shards': ALL,
      'meridian.progress.trialWon': '1',
      'meridian.progress.mirrorPassed': '1',
      'meridian.progress.riteDone': '1',
      'meridian.bound': 'true',
      'meridian.marthaClues': '{}',
      'meridian.spoken.oneOfUs': '1',
      'meridian.cookies': 'accepted',
      'meridian.prayer': '{"text":"hi"}',
      'meridian.subscribed': '1',
    }
    expect(settle(s)).toEqual({
      'meridian.cookies': 'accepted',
      'meridian.prayer': '{"text":"hi"}',
      'meridian.subscribed': '1',
    })
  })

  it('a member with a broken window cannot hold a win or a Mirror pass', () => {
    const s = { ...member, 'meridian.shards': SOME, 'meridian.progress.trialWon': '1', 'meridian.progress.mirrorPassed': '1' }
    expect(settle(s)).toEqual({ ...member, 'meridian.shards': SOME })
  })

  it('a Mirror pass needs a win', () => {
    const s = { ...member, 'meridian.shards': ALL, 'meridian.progress.mirrorPassed': '1' }
    expect(staleKeys(s)).toEqual(['meridian.progress.mirrorPassed'])
  })

  it('kept needs the rite, and the rite needs only membership', () => {
    expect(staleKeys({ ...member, 'meridian.bound': 'true' })).toEqual(['meridian.bound'])
    expect(staleKeys({ ...member, 'meridian.progress.riteDone': '1', 'meridian.bound': 'true' })).toEqual([])
  })

  it('kept and Mirror passed never stand together', () => {
    const s = {
      ...member,
      'meridian.shards': ALL,
      'meridian.progress.trialWon': '1',
      'meridian.progress.mirrorPassed': '1',
      'meridian.progress.riteDone': '1',
      'meridian.bound': 'true',
    }
    expect(staleKeys(s)).toEqual(['meridian.progress.mirrorPassed'])
  })

  it('a full, valid run is left alone', () => {
    const s = { ...member, 'meridian.shards': ALL, 'meridian.progress.trialWon': '1', 'meridian.progress.mirrorPassed': '1' }
    expect(staleKeys(s)).toEqual([])
  })

  it('judge mode may hold progress without joining or a whole window', () => {
    const s = { 'meridian.demo': '1', 'meridian.progress.trialWon': '1', 'meridian.progress.mirrorPassed': '1' }
    expect(staleKeys(s)).toEqual([])
  })

  it('is idempotent for every combination of the flags', () => {
    const toggles = [
      ['meridian.fullName', 'Ada'],
      ['meridian.demo', '1'],
      ['meridian.shards', ALL],
      ['meridian.progress.trialWon', '1'],
      ['meridian.progress.mirrorPassed', '1'],
      ['meridian.progress.riteDone', '1'],
      ['meridian.bound', 'true'],
    ] as const
    for (let mask = 0; mask < 1 << toggles.length; mask++) {
      const s: Record<string, string> = {}
      toggles.forEach(([k, v], i) => {
        if (mask & (1 << i)) s[k] = v
      })
      const once = settle(s)
      expect(staleKeys(once)).toEqual([])
      // Invariants hold after settling.
      const has = (k: string) => once[k] !== undefined
      const allowed = has('meridian.fullName') || has('meridian.demo')
      if (!allowed) expect(has('meridian.shards') || has('meridian.bound')).toBe(false)
      if (has('meridian.progress.mirrorPassed')) expect(has('meridian.progress.trialWon')).toBe(true)
      if (has('meridian.bound')) {
        expect(has('meridian.progress.riteDone')).toBe(true)
        expect(has('meridian.progress.mirrorPassed')).toBe(false)
      }
      if (has('meridian.progress.trialWon') && !has('meridian.demo')) {
        expect(once['meridian.shards']).toBe(ALL)
      }
    }
  })
})

describe('storage helpers', () => {
  beforeEach(() => window.sessionStorage.clear())
  afterEach(() => {
    window.sessionStorage.clear()
    vi.restoreAllMocks()
  })

  it('applyGameRules removes only the broken keys', () => {
    window.sessionStorage.setItem('meridian.progress.trialWon', '1')
    window.sessionStorage.setItem('meridian.cookies', 'accepted')
    applyGameRules()
    expect(window.sessionStorage.getItem('meridian.progress.trialWon')).toBeNull()
    expect(window.sessionStorage.getItem('meridian.cookies')).toBe('accepted')
  })

  it('clearGameState forgets everything except the sound mute', () => {
    window.sessionStorage.setItem('meridian.fullName', 'Ada')
    window.sessionStorage.setItem('meridian.shards', ALL)
    window.sessionStorage.setItem('meridian.prayer', '{}')
    window.sessionStorage.setItem('meridian.cookies', 'accepted')
    window.sessionStorage.setItem('meridian.muted', 'muted')
    window.sessionStorage.setItem('other.app', 'x')
    clearGameState()
    expect(window.sessionStorage.getItem('meridian.fullName')).toBeNull()
    expect(window.sessionStorage.getItem('meridian.shards')).toBeNull()
    expect(window.sessionStorage.getItem('meridian.prayer')).toBeNull()
    expect(window.sessionStorage.getItem('meridian.cookies')).toBeNull()
    expect(window.sessionStorage.getItem('meridian.muted')).toBe('muted')
    expect(window.sessionStorage.getItem('other.app')).toBe('x')
  })

  it('endRunAfterEscape forgets the run but keeps judge mode, sound and answered notices', () => {
    window.sessionStorage.setItem('meridian.fullName', 'Ada')
    window.sessionStorage.setItem('meridian.shards', ALL)
    window.sessionStorage.setItem('meridian.progress.mirrorPassed', '1')
    window.sessionStorage.setItem('meridian.demo', '1')
    window.sessionStorage.setItem('meridian.muted', 'muted')
    window.sessionStorage.setItem('meridian.cookies', 'accepted')
    endRunAfterEscape()
    expect(window.sessionStorage.getItem('meridian.fullName')).toBeNull()
    expect(window.sessionStorage.getItem('meridian.shards')).toBeNull()
    expect(window.sessionStorage.getItem('meridian.progress.mirrorPassed')).toBeNull()
    expect(window.sessionStorage.getItem('meridian.demo')).toBe('1')
    expect(window.sessionStorage.getItem('meridian.muted')).toBe('muted')
    expect(window.sessionStorage.getItem('meridian.cookies')).toBe('accepted')
  })

  it('/?reset=1 clears the state and drops the parameter', () => {
    window.history.replaceState(null, '', '/?reset=1')
    window.sessionStorage.setItem('meridian.fullName', 'Ada')
    handleResetParam()
    expect(window.sessionStorage.getItem('meridian.fullName')).toBeNull()
    expect(window.location.search).toBe('')
  })
})
