import { afterEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { ArchiveLayout } from '../../../features/archive/ArchiveLayout'
import { SoundProvider } from '../../../features/archive/audio/SoundContext'
import { CONTENT_NOTE } from '../../../content/archive/shell'

function renderLayout() {
  window.sessionStorage.setItem('meridian.fullName', 'Test Member')
  return render(
    <MemoryRouter initialEntries={['/x']}>
      <SoundProvider>
        <Routes>
          <Route element={<ArchiveLayout />}>
            <Route path="/x" element={<button type="button">page</button>} />
          </Route>
        </Routes>
      </SoundProvider>
    </MemoryRouter>,
  )
}

afterEach(() => window.sessionStorage.clear())

describe('ContentNote in ArchiveLayout', () => {
  it('shows once, focuses Continue, ignores Escape, and remembers dismissal', async () => {
    const user = userEvent.setup()
    const first = renderLayout()
    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveTextContent(CONTENT_NOTE.text)
    const button = screen.getByRole('button', { name: 'Continue' })
    expect(button).toHaveFocus()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeNull()

    await user.click(button)
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(window.sessionStorage.getItem(CONTENT_NOTE.storageKey)).toBe('1')

    first.unmount()
    renderLayout()
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})
