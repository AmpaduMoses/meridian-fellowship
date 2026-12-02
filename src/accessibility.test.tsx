import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import axe from 'axe-core'
import App from './App'

// jsdom has no layout engine, so colour contrast cannot be computed here.
const axeOptions: axe.RunOptions = {
  rules: { 'color-contrast': { enabled: false } },
}

async function violationsFor(path: string): Promise<axe.Result[]> {
  const { container } = render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
  const results = await axe.run(container, axeOptions)
  return results.violations
}

describe('accessibility (axe-core)', () => {
  it('home page has no axe violations', async () => {
    expect(await violationsFor('/')).toEqual([])
  })

  it('join page has no axe violations', async () => {
    expect(await violationsFor('/join')).toEqual([])
  })

  it('home page has a skip link targeting the main landmark', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    )
    const skip = container.querySelector('a.skip-link')
    expect(skip).toHaveAttribute('href', '#main-content')
    expect(container.querySelector('main#main-content')).not.toBeNull()
  })

  it('every image on the home page has non-empty alt text', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    )
    const imgs = container.querySelectorAll('img')
    expect(imgs.length).toBeGreaterThan(0)
    imgs.forEach((img) => expect(img.getAttribute('alt')?.trim()).toBeTruthy())
  })
})
