import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { clearProgress, setProgress } from '../../../features/archive/progress'
import { PANEL_IDS } from '../../../features/archive/rules/shatteredWindow'
import { JudgeProvider } from '../../../features/judge/JudgeProvider'
import { ShardsProvider, useShards } from '../Shards/ShardsContext'
import { EscapeControl } from './EscapeControl'

function Where() {
  return <p data-testid="where">{useLocation().pathname}</p>
}

function FindAll() {
  const { recover } = useShards()
  return (
    <button type="button" onClick={() => PANEL_IDS.forEach((id) => recover(id))}>
      find all
    </button>
  )
}

function setup(url = '/antimeridian') {
  render(
    <MemoryRouter initialEntries={[url]}>
      <JudgeProvider>
        <ShardsProvider>
          <FindAll />
          <EscapeControl />
          <Routes>
            <Route path="*" element={<Where />} />
          </Routes>
        </ShardsProvider>
      </JudgeProvider>
    </MemoryRouter>,
  )
  return userEvent.setup()
}

const escapeButton = () => screen.getByRole('button', { name: 'Escape the archive' })

describe('EscapeControl', () => {
  beforeEach(() => {
    window.sessionStorage.clear()
    clearProgress()
  })

  it('is a button and shows the blocked panel while the window is broken', async () => {
    const user = setup()
    await user.click(escapeButton())
    expect(screen.getByRole('alertdialog')).toHaveTextContent('The door you came through is gone.')
    expect(screen.getByRole('alertdialog')).toHaveTextContent('Find the six pieces.')
    expect(screen.getByText('0 of 6')).toBeInTheDocument()
    expect(screen.getByTestId('where')).toHaveTextContent('/antimeridian')
  })

  it('closes with Escape key and returns focus', async () => {
    const user = setup()
    await user.click(escapeButton())
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('alertdialog')).toBeNull()
    expect(escapeButton()).toHaveFocus()
  })

  it('closes with the Close button', async () => {
    const user = setup()
    await user.click(escapeButton())
    await user.click(screen.getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('alertdialog')).toBeNull()
    expect(escapeButton()).toHaveFocus()
  })

  it('goes to the Way Out when the window is whole', async () => {
    const user = setup()
    await user.click(screen.getByText('find all'))
    await user.click(escapeButton())
    expect(screen.getByTestId('where')).toHaveTextContent('/antimeridian/way-out')
  })

  it('goes to Daylight once the Mirror Room is passed', async () => {
    setProgress('mirrorPassed')
    const user = setup()
    await user.click(escapeButton())
    expect(screen.getByTestId('where')).toHaveTextContent('/antimeridian/daylight')
  })

  it('goes to the church from Daylight itself', async () => {
    setProgress('mirrorPassed')
    const user = setup('/antimeridian/daylight')
    await user.click(escapeButton())
    expect(screen.getByTestId('where')).toHaveTextContent(/^\/$/)
  })

  it('goes straight to the church with ?demo=1 and records nothing', async () => {
    const user = setup('/antimeridian?demo=1')
    await user.click(escapeButton())
    expect(screen.getByTestId('where')).toHaveTextContent(/^\/$/)
    expect(Object.keys(window.sessionStorage)).toEqual(['meridian.demo'])
  })
})
