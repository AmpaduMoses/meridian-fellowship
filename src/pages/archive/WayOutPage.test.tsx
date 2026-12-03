import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { MemberProvider } from '../../components/archive/Member/MemberContext'
import { ShardsProvider } from '../../components/archive/Shards/ShardsContext'
import { SoundProvider } from '../../features/archive/audio/SoundContext'
import WayOutPage from './WayOutPage'

function renderPage() {
  return render(
    <MemoryRouter>
      <SoundProvider>
        <MemberProvider seedName="Ada Lovelace" seedJoinedAt={new Date('2026-12-01T00:51:00')}>
          <ShardsProvider>
            <WayOutPage />
          </ShardsProvider>
        </MemberProvider>
      </SoundProvider>
    </MemoryRouter>,
  )
}

describe('WayOutPage doors', () => {
  beforeEach(() => {
    sessionStorage.clear()
  })

  it('renders three doors as links named Door 1, 2 and 3, none named Lucia', () => {
    renderPage()
    const links = screen.getAllByRole('link', { name: /^Door \d$/ })
    expect(links.map((l) => l.getAttribute('aria-label'))).toEqual(['Door 1', 'Door 2', 'Door 3'])
    expect(screen.queryByRole('link', { name: /lucia/i })).toBeNull()
  })

  it('makes each door keyboard-focusable in order', async () => {
    const user = userEvent.setup()
    renderPage()
    const links = screen.getAllByRole('link', { name: /^Door \d$/ })
    for (const link of links) {
      expect(link.getAttribute('href')).toBeTruthy()
      expect(link.getAttribute('tabindex')).not.toBe('-1')
    }
    // Tab through the page; every door must receive focus, in order.
    const reached: Element[] = []
    for (let i = 0; i < 60 && reached.length < links.length; i++) {
      await user.tab()
      if (links.includes(document.activeElement as HTMLAnchorElement)) reached.push(document.activeElement!)
    }
    expect(reached).toEqual(links)
  })
})
