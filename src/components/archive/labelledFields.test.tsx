import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { SoundProvider } from '../../features/archive/audio/SoundContext'
import { ShardsProvider } from './Shards/ShardsContext'
import { MemberProvider } from './Member/MemberContext'
import { MembershipCard } from './Member/MembershipCard'
import { JoinedLine } from './Member/JoinedLine'
import LightbearersPage from '../../pages/archive/LightbearersPage'
import KeptPage from '../../pages/archive/KeptPage'
import { LIGHTBEARER_DOSSIERS, glanceFields } from '../../content/archive/lightbearers'

const labelledFieldCss = readFileSync(
  resolve(process.cwd(), 'src/components/archive/LabelledField/LabelledField.css'),
  'utf8',
)

/** Every text node under `root` whose text contains all of `needles`. */
function textNodesWithAll(root: Node, needles: readonly string[]): string[] {
  const found: string[] = []
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent ?? ''
    if (needles.every((needle) => text.includes(needle))) found.push(text)
  }
  return found
}

function withProviders(children: React.ReactNode) {
  return (
    <MemoryRouter>
      <SoundProvider>
        <MemberProvider seedName="Ada Lovelace" seedJoinedAt={new Date('2026-12-01T00:51:00')}>
          <ShardsProvider>{children}</ShardsProvider>
        </MemberProvider>
      </SoundProvider>
    </MemoryRouter>
  )
}

beforeEach(() => {
  window.sessionStorage.clear()
  window.scrollTo = vi.fn()
})

describe('labelled fields: the membership card', () => {
  it('puts "Joined:" and "Leaves:" in separate lines and separate text nodes', () => {
    const { container } = render(
      withProviders(<MembershipCard shownName="Ada Lovelace" fullName="Ada Lovelace" stamped />),
    )
    expect(textNodesWithAll(container, ['Joined:', 'Leaves:'])).toEqual([])
    const fields = container.querySelectorAll('.am-membership__joined .am-field')
    expect(fields).toHaveLength(2)
    expect(fields[0].querySelector('.am-field__label')?.textContent).toBe('Joined:')
    expect(fields[1].querySelector('.am-field__label')?.textContent).toBe('Leaves:')
    expect(fields[0].contains(fields[1])).toBe(false)
  })

  it('shows the join time in the value element, not the label', () => {
    const { container } = render(
      withProviders(<MembershipCard shownName="Ada Lovelace" fullName="Ada Lovelace" stamped />),
    )
    expect(container.querySelector('.am-field__value')?.textContent).toBe('1 December 2026, 00:51')
  })

  it('shows "never." in red #B3141B', () => {
    const { container } = render(withProviders(<JoinedLine />))
    const never = container.querySelector('.am-field__never')
    expect(never?.textContent).toBe('never.')
    expect(labelledFieldCss.toLowerCase()).toMatch(/\.am-field__never\s*\{[^}]*color:\s*#b3141b/)
  })

  it('uses the label font for labels and the body font for values', () => {
    expect(labelledFieldCss).toMatch(/\.am-field__label\s*\{[^}]*font-family:\s*var\(--am-font-label\)/)
    expect(labelledFieldCss).toMatch(/\.am-field__value\s*\{[^}]*font-family:\s*var\(--am-font-type\)/)
  })
})

describe('labelled fields: the Kept certificate', () => {
  it('puts "Joined:" and "Leaves:" in separate lines and separate text nodes', () => {
    const { container } = render(withProviders(<KeptPage />))
    expect(textNodesWithAll(container, ['Joined:', 'Leaves:'])).toEqual([])
    expect(container.querySelectorAll('.am-kept__joined .am-field')).toHaveLength(2)
  })
})

describe('labelled fields: Lore dossiers', () => {
  it('splits "Public role" and "Public bio" into separate fields in the data', () => {
    for (const dossier of LIGHTBEARER_DOSSIERS) {
      const glance = dossier.entries.find((entry) => entry.heading === 'At a glance')
      if (!glance) continue
      const labels = glanceFields(glance.segments).map((field) => field.label)
      expect(labels).toContain('Public role')
      expect(labels).toContain('Public bio')
      for (const field of glanceFields(glance.segments)) {
        const text = field.segments.map((s) => s.text).join('')
        expect(text).not.toMatch(/Public (role|bio):/)
      }
    }
  })

  it('renders every dossier with each "At a glance" field on its own line', async () => {
    const user = userEvent.setup()
    render(withProviders(<LightbearersPage />))
    const loreButtons = screen.getAllByRole('button', { name: /^Lore/ })
    expect(loreButtons.length).toBe(LIGHTBEARER_DOSSIERS.length + 1) // seven Lightbearers and the Lamplighters

    let checked = 0
    for (const button of loreButtons.slice(0, LIGHTBEARER_DOSSIERS.length)) {
      await user.click(button)
      const dialog = await screen.findByRole('dialog')
      expect(textNodesWithAll(dialog, ['Public role:', 'Public bio:'])).toEqual([])
      const roles = dialog.querySelectorAll('.am-field')
      const labels = [...dialog.querySelectorAll('.am-field__label')].map((el) => el.textContent)
      if (labels.includes('Public role:')) {
        expect(labels).toContain('Public bio:')
        const role = [...roles].find((el) => el.textContent?.startsWith('Public role:'))
        const bio = [...roles].find((el) => el.textContent?.startsWith('Public bio:'))
        expect(role).toBeDefined()
        expect(bio).toBeDefined()
        expect(role?.contains(bio as Node)).toBe(false)
        expect(bio?.contains(role as Node)).toBe(false)
        checked += 1
      }
      await user.click(within(dialog).getByRole('button', { name: 'Close dossier' }))
    }
    // Elias has no "At a glance"; the other six do.
    expect(checked).toBe(6)
  })
})
