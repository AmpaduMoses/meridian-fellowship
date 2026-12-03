import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { MemberProvider } from '../../components/archive/Member/MemberContext'
import { SHARDS_STORAGE_KEY, ShardsProvider } from '../../components/archive/Shards/ShardsContext'
import { SoundProvider } from '../../features/archive/audio/SoundContext'
import { shepherdsContent } from '../../content/archive/shepherds'
import ShepherdsPage from './ShepherdsPage'

function setup() {
  const view = render(
    <MemoryRouter initialEntries={['/antimeridian/shepherds']}>
      <SoundProvider>
        <MemberProvider seedName="Ada Lovelace" seedJoinedAt={new Date('2026-12-01T00:51:00')}>
          <ShardsProvider>
            <ShepherdsPage />
          </ShardsProvider>
        </MemberProvider>
      </SoundProvider>
    </MemoryRouter>,
  )
  return { view, user: userEvent.setup() }
}

const storedShards = () => JSON.parse(window.sessionStorage.getItem(SHARDS_STORAGE_KEY) ?? '[]') as string[]
const read = (rel: string) => readFileSync(resolve(process.cwd(), rel), 'utf8')

describe("Peter's Cross trigger", () => {
  beforeEach(() => window.sessionStorage.clear())

  it("sits inside the last portrait's frame", () => {
    const { view } = setup()
    const trigger = view.container.querySelector('.am-shepherds__neck-cross')
    expect(trigger).not.toBeNull()
    expect(view.container.querySelectorAll('.am-shepherds__neck-cross')).toHaveLength(1)
    const items = view.container.querySelectorAll('.am-shepherds__item')
    const last = items[items.length - 1]
    expect(last.querySelector('.am-shepherds__frame')?.contains(trigger)).toBe(true)
  })

  it('awards peters-cross when clicked', async () => {
    const { view, user } = setup()
    expect(storedShards()).not.toContain('peters-cross')
    await user.click(view.container.querySelector('.am-shepherds__neck-cross') as HTMLElement)
    expect(storedShards()).toContain('peters-cross')
  })

  it('is a native button operable with Enter, with a name that does not reveal the shard', async () => {
    const { view, user } = setup()
    const trigger = view.container.querySelector('.am-shepherds__neck-cross') as HTMLElement
    expect(trigger.tagName).toBe('BUTTON')
    expect(trigger).toHaveAttribute('type', 'button')
    expect(trigger).toHaveAccessibleName(shepherdsContent.shardAriaLabel)
    expect(trigger.getAttribute('aria-label')).not.toMatch(/shard|cross|peter/i)
    trigger.focus()
    expect(trigger).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(storedShards()).toContain('peters-cross')
    expect(screen.getAllByRole('button').includes(trigger)).toBe(true)
  })

  it('leaves no am-shepherds__shadow in the DOM, the page source or the CSS', () => {
    const { view } = setup()
    expect(view.container.querySelector('.am-shepherds__shadow')).toBeNull()
    expect(read('src/pages/archive/ShepherdsPage.css')).not.toContain('am-shepherds__shadow')
    expect(read('src/pages/archive/ShepherdsPage.tsx')).not.toContain('am-shepherds__shadow')
  })

  it('has no old "shadow" shard wording in the content files', () => {
    for (const file of ['src/content/archive/shepherds.ts', 'src/content/archive/marthaClues.ts']) {
      expect(read(file), file).not.toMatch(/shadow/i)
    }
  })
})
