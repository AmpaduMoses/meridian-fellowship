import { describe, expect, it, vi } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import { PentagramLoader, ProcessingInitiation } from './index'
import { pentagramStrokes, pentagramVertices } from './pentagram'
import { PENTAGRAM_LABELS } from '../../../content/archive/pentagramLoader'

describe('pentagram geometry', () => {
  const v = pentagramVertices(50, 50, 32)

  it('has exactly one point down and none pointing up', () => {
    const maxY = Math.max(...v.map((p) => p.y))
    const minY = Math.min(...v.map((p) => p.y))
    expect(v.filter((p) => p.y === maxY)).toHaveLength(1)
    expect(v.find((p) => p.y === maxY)?.x).toBe(50)
    // The topmost vertices are a pair, so the apex is not a single top point.
    const top = v.filter((p) => p.y === minY)
    expect(top).toHaveLength(2)
    expect(top.every((p) => p.x !== 50)).toBe(true)
  })

  it('draws five strokes', () => {
    expect(pentagramStrokes(v)).toHaveLength(5)
  })
})

describe('PentagramLoader', () => {
  it('renders a status with the label and all five point labels', () => {
    const { container } = render(<PentagramLoader label="Loading" />)
    expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument()
    for (const name of PENTAGRAM_LABELS) expect(screen.getByText(name)).toBeInTheDocument()
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it('puts Elias Wren at the bottom point', () => {
    render(<PentagramLoader />)
    const bottom = screen.getByText('Elias Wren')
    expect(bottom.getAttribute('text-anchor')).toBe('middle')
  })

  it('calls onSettled after done', () => {
    vi.useFakeTimers()
    const onSettled = vi.fn()
    const { rerender } = render(<PentagramLoader onSettled={onSettled} />)
    expect(onSettled).not.toHaveBeenCalled()
    rerender(<PentagramLoader done onSettled={onSettled} />)
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(onSettled).toHaveBeenCalledTimes(1)
    vi.useRealTimers()
  })
})

describe('ProcessingInitiation', () => {
  it('shows the text and calls onDone after 2000ms', () => {
    vi.useFakeTimers()
    const onDone = vi.fn()
    render(<ProcessingInitiation onDone={onDone} />)
    expect(screen.getByRole('status', { name: 'Processing your initiation…' })).toBeInTheDocument()
    act(() => {
      vi.advanceTimersByTime(1999)
    })
    expect(onDone).not.toHaveBeenCalled()
    act(() => {
      vi.advanceTimersByTime(1)
    })
    expect(onDone).toHaveBeenCalledTimes(1)
    vi.useRealTimers()
  })
})
