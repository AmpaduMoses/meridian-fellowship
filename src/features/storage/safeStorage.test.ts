import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSafeStorage } from './safeStorage'

describe('safeStorage', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    window.sessionStorage.clear()
  })

  it('reads and writes the real store', () => {
    const s = createSafeStorage('session')
    s.set('k', 'v')
    expect(window.sessionStorage.getItem('k')).toBe('v')
    expect(s.get('k')).toBe('v')
    s.remove('k')
    expect(s.get('k', 'fb')).toBe('fb')
  })

  it('falls back to memory when the store throws', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('denied')
    })
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('denied')
    })
    const s = createSafeStorage('session')
    s.set('k', 'v')
    expect(s.get('k')).toBe('v')
    s.remove('k')
    expect(s.get('k')).toBeUndefined()
  })
})
