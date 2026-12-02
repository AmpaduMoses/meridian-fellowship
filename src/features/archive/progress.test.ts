import { beforeEach, describe, expect, it } from 'vitest'
import { clearProgress, hasProgress, setProgress } from './progress'

describe('progress flags', () => {
  beforeEach(() => clearProgress())

  it('starts unset and persists a flag under the meridian.progress prefix', () => {
    expect(hasProgress('riteDone')).toBe(false)
    setProgress('riteDone')
    expect(hasProgress('riteDone')).toBe(true)
    expect(hasProgress('mirrorPassed')).toBe(false)
    expect(window.sessionStorage.getItem('meridian.progress.riteDone')).toBe('1')
  })
})
