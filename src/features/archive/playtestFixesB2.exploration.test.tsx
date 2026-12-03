/**
 * Bug condition exploration for playtest-fixes-batch-b2 (task 1).
 * Each test asserts the FIXED behaviour from bugfix.md section 2, so each is expected to FAIL on unfixed code.
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { MemberProvider } from '../../components/archive/Member/MemberContext'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import { ShardsProvider } from '../../components/archive/Shards/ShardsContext'
import { ShardTrigger } from '../../components/archive/Shards/ShardTrigger'
import { MARTHA_PAGE_COPY } from '../../content/archive/marthaClues'
import { FOOTER } from '../../content/archive/shell'
import { PINNED_PHOTOS } from '../../content/archive/exposed'
import {
  DREAD_LINES,
  INVESTIGATOR_QUESTIONS,
  TRIAL_COPY,
  TRIAL_HUB_COPY,
} from '../../content/archive/trials'
import ExposedPage from '../../pages/archive/ExposedPage'
import { SoundProvider } from './audio/SoundContext'
import ArchiveRoutes from './ArchiveRoutes'
import { clearProgress } from './progress'

beforeEach(() => {
  window.sessionStorage.clear()
  window.scrollTo = vi.fn()
  Element.prototype.scrollIntoView = vi.fn()
})

describe('B2 copy defects', () => {
  it('TRIAL_HUB_COPY.rules holds the rules line (2.1)', () => {
    expect((TRIAL_HUB_COPY as Record<string, unknown>).rules).toBe(
      'Each door holds six questions. Answer at least four correctly to pass. A third wrong answer sends you back to the doors. One door is enough to reach the Mirror Room, but you may try them all.',
    )
  })

  it("MARTHA_PAGE_COPY is renamed to Martha's clues with new labels (2.11)", () => {
    expect(MARTHA_PAGE_COPY.title).toBe("Martha's clues")
    expect(MARTHA_PAGE_COPY.tabLabel).toBe("Martha's clues")
    expect(MARTHA_PAGE_COPY.hintLabel).toBe('Tell me more')
    expect(MARTHA_PAGE_COPY.showLabel).toBe('Where exactly?')
    expect(MARTHA_PAGE_COPY.waitNote).toBe('Martha is still writing\u2026')
  })

  it('FOOTER.schedule reads once, with 06/06/06 (2.25)', () => {
    expect(FOOTER.schedule).toBe('Fridays 00:00 (members) \u00B7 every week since 06/06/06')
  })

  it('investigator copy never mentions Ji-hyun (2.6)', () => {
    // The Ji-hyun Park answer option in the existing question text stays (3.4), so it is excluded.
    const questionText = INVESTIGATOR_QUESTIONS.map((q) => q.question).join('\n')
    const dread = DREAD_LINES.investigator.map((d) => d.text).join('\n')
    const shared = Object.values(TRIAL_COPY).join('\n')
    expect(questionText).not.toMatch(/Ji-hyun/)
    expect(dread).not.toMatch(/Ji-hyun/)
    // TRIAL_COPY.noticed is the single line shown for both games, including the investigator's.
    expect(shared).not.toMatch(/Ji-hyun/)
  })

  it('archive home shows "Founded 06 \u00B7 06 \u00B7 06" under the motto (2.26)', async () => {
    window.sessionStorage.setItem('meridian.archive.contentNote', '1')
    window.sessionStorage.setItem('meridian.fullName', 'Ada Lovelace')
    clearProgress()
    render(
      <MemoryRouter initialEntries={['/antimeridian']}>
        <Routes>
          <Route path="/antimeridian/*" element={<SoundProvider><ArchiveRoutes /></SoundProvider>} />
        </Routes>
      </MemoryRouter>,
    )
    await screen.findByText('114,204 souls bound. None released.', {}, { timeout: 15000 })
    expect(screen.getByText('Founded 06 \u00B7 06 \u00B7 06')).toBeTruthy()
  })
})

function Where() {
  const loc = useLocation()
  return <p data-testid="where">{loc.pathname}</p>
}

function renderWith(ui: React.ReactNode, path = '/antimeridian/exposed') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <SoundProvider>
        <MemberProvider seedName="Ada Lovelace" seedJoinedAt={new Date('2026-12-01T00:51:00')}>
          <ShardsProvider>
            <Where />
            {ui}
          </ShardsProvider>
        </MemberProvider>
      </SoundProvider>
    </MemoryRouter>,
  )
}

describe('B2 component defects', () => {
  it('the shard counter goes to archive home and does not open Martha\u2019s panel (2.13)', async () => {
    const user = userEvent.setup()
    renderWith(
      <PageShell>
        <p>body</p>
      </PageShell>,
    )
    await user.click(screen.getByRole('button', { name: /shards? recovered|window/i }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(screen.getByTestId('where').textContent).toBe('/antimeridian')
  })

  it('renders exactly one red marker circle on the board (2.18)', () => {
    const { container } = renderWith(<ExposedPage />)
    expect(container.querySelectorAll('.am-exposed__circle')).toHaveLength(1)
  })

  it.each(['1918', '1967', '2003'])('the %s scrap renders its Gazette scan as an img (2.17)', (year) => {
    const { container } = renderWith(<ExposedPage />)
    expect(container.querySelector(`img[src="/images/gazette-${year}.webp"]`)).not.toBeNull()
  })

  it('Daniel Price (c1984) has no pinned corner photo (2.19)', () => {
    expect(PINNED_PHOTOS.c1984).toBeUndefined()
    const { container } = renderWith(<ExposedPage />)
    expect(container.querySelector('img[src="/images/daniel-price-1984.webp"].am-exposed__photo')).toBeNull()
  })

  it('clicking a shard trigger shows the shard image and its name (2.22)', async () => {
    const user = userEvent.setup()
    const { container } = renderWith(<ShardTrigger id="the-trial" label="A knot" />)
    await user.click(screen.getByRole('button', { name: 'A knot' }))
    expect(container.ownerDocument.querySelector('img[src="/images/shards/shard-the-trial.webp"]')).not.toBeNull()
    expect(screen.getByText('The Trial')).toBeTruthy()
  })
})
