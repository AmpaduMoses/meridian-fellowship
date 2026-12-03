/**
 * Preservation tests (playtest-fixes-batch-b2, task 2).
 * Everything here must pass on the UNFIXED code and keep passing after the fix.
 * Other preservation checks already live in: trials.routes.test.tsx (win sets trialWon, Lucia never wins),
 * rules/trials.test.ts (shuffle permutation, correctIndex tracking), wall.test.ts, labelledFields.test.tsx,
 * joinReveal.integration.test.tsx (join gate), fileOrder.test.ts (Way Out sealed/open).
 */
import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ShardsProvider, SHARDS_STORAGE_KEY, useShards } from '../../components/archive/Shards/ShardsContext'
import { MARTHA_CLUES } from '../../content/archive/marthaClues'
import { advanceClue, CLUE_DELAY_MS, nextClueEnabled } from './rules/clueTimer'
import { PANEL_IDS, windowProgress } from './rules/shatteredWindow'

function Probe() {
  const { found, recover } = useShards()
  return (
    <>
      <p data-testid="count">{found.size}</p>
      <button type="button" onClick={() => recover('the-wolf')}>
        wolf
      </button>
      <button type="button" onClick={() => PANEL_IDS.forEach((id) => recover(id))}>
        all
      </button>
    </>
  )
}

describe('B2 preservation: shards', () => {
  beforeEach(() => window.sessionStorage.clear())

  it('recover is idempotent and persists to sessionStorage', async () => {
    const user = userEvent.setup()
    render(
      <ShardsProvider>
        <Probe />
      </ShardsProvider>,
    )
    await user.click(screen.getByText('wolf'))
    await user.click(screen.getByText('wolf'))
    expect(screen.getByTestId('count')).toHaveTextContent('1')
    expect(JSON.parse(window.sessionStorage.getItem(SHARDS_STORAGE_KEY) ?? '[]')).toEqual(['the-wolf'])
  })

  it('six shards restore the window, which opens The Way Out', async () => {
    const user = userEvent.setup()
    render(
      <ShardsProvider>
        <Probe />
      </ShardsProvider>,
    )
    expect(windowProgress(new Set()).restored).toBe(false)
    await user.click(screen.getByText('all'))
    expect(screen.getByTestId('count')).toHaveTextContent('6')
    const stored = new Set<string>(JSON.parse(window.sessionStorage.getItem(SHARDS_STORAGE_KEY) ?? '[]') as string[])
    expect(windowProgress(stored).restored).toBe(true)
    expect(windowProgress(new Set(PANEL_IDS.slice(0, 5))).restored).toBe(false)
  })
})

describe("B2 preservation: Martha's riddles, nudges, places and timers", () => {
  it('keeps the six riddles and nudges word for word', () => {
    expect(MARTHA_CLUES.map((c) => [c.id, c.riddle, c.nudge])).toEqual([
      ['the-wolf', 'There is a wolf among the singers. His own name gives him away.', "Read Brother Dmitri's file."],
      [
        'the-denial',
        'One man asks the same question every sixth of June. Find the answer he is always given.',
        "Read Deacon Tosin's file.",
      ],
      ['the-last-supper', 'On Wednesdays I count the plates.', 'My notebook, in Correspondence.'],
      [
        'the-kiss',
        'A betrayal is always sealed. Look for the seal that prints the wrong way up.',
        "Thomas Wren's letter to Lucia.",
      ],
      [
        'the-trial',
        'Everyone who came close is pinned to one wall. Follow the threads to where they meet.',
        'The Exposed.',
      ],
      [
        'peters-cross',
        'He has worn a cross at his throat in every face. Look at the newest one.',
        'The Shepherds, the last portrait.',
      ],
    ])
  })

  it('keeps the places pointing at the same spots', () => {
    expect(MARTHA_CLUES.map((c) => c.place)).toEqual([
      expect.stringContaining('the word volk.'),
      expect.stringContaining('"Not yet."'),
      expect.stringContaining('"one place more".'),
      expect.stringContaining('the brass seal.'),
      expect.stringContaining('the knot between the 1984 and 2009 threads.'),
      expect.stringContaining("the cross at Elias's neck in the last portrait."),
    ])
  })

  it('unlocks each level after 60 seconds and stops at level 3', () => {
    expect(CLUE_DELAY_MS).toBe(60_000)
    const s1 = { level: 1 as const, levelShownAt: 0 }
    expect(nextClueEnabled(s1, CLUE_DELAY_MS - 1)).toBe(false)
    expect(advanceClue(s1, CLUE_DELAY_MS - 1)).toBe(s1)
    const s2 = advanceClue(s1, CLUE_DELAY_MS)
    expect(s2).toEqual({ level: 2, levelShownAt: CLUE_DELAY_MS })
    const s3 = advanceClue(s2, CLUE_DELAY_MS * 2)
    expect(s3.level).toBe(3)
    expect(nextClueEnabled(s3, CLUE_DELAY_MS * 10)).toBe(false)
  })
})
