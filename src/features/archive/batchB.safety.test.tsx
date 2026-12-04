import { SoundProvider } from './audio/SoundContext'
import { fireEvent, render, screen } from '@testing-library/react'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { BloodAsset, BloodPreset } from '../../components/archive/Atmosphere'
import { DoorCover } from '../../components/archive/Doors/DoorCover'
import { ShardsProvider } from '../../components/archive/Shards/ShardsContext'
import { MarthaPage } from '../../components/archive/Shards/MarthaPage'
import { Bulletin } from '../../components/archive/Trial/Bulletin'
import { Scripture } from '../../components/archive/Ornaments/Scripture'
import { BLOOD_PRESETS } from '../../content/archive/blood'
import { MARTHA_CLUES, MARTHA_PAGE_COPY } from '../../content/archive/marthaClues'
import { LUCIA_COPY, LUCIA_QUESTIONS, TRIAL_DOORS, type TrialId } from '../../content/archive/trials'
import { VERSES } from '../../content/archive/verses'
import { VERSES_FIXTURE } from '../../content/archive/verses.fixture'
import ArchiveRoutes from './ArchiveRoutes'
import { JudgeProvider } from '../judge/JudgeProvider'
import { clearProgress, setProgress } from './progress'
import { saveSignup } from '../registration/storage'

vi.mock('framer-motion', async (importOriginal) => {
  const actual = await importOriginal<typeof import('framer-motion')>()
  return { ...actual, useReducedMotion: () => true }
})

function Where() {
  return <p data-testid="where">{useLocation().pathname}</p>
}

function renderArchive(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <JudgeProvider>
      <Where />
      <Routes>
        <Route path="/antimeridian/*" element={<SoundProvider><ArchiveRoutes /></SoundProvider>} />
        <Route path="/" element={<p>church homepage</p>} />
        <Route path="/join" element={<p>join page</p>} />
      </Routes>
      </JudgeProvider>
    </MemoryRouter>,
  )
}

beforeEach(() => {
  window.sessionStorage.clear()
  window.sessionStorage.setItem('meridian.archive.contentNote', '1')
  // The Way Out and the trials need the whole window: all six shards.
  window.sessionStorage.setItem('meridian.shards', JSON.stringify(['the-wolf', 'the-last-supper', 'the-kiss', 'the-denial', 'the-trial', 'peters-cross']))
  clearProgress()
  window.scrollTo = vi.fn()
})

describe('new decorative elements are aria-hidden (17.1, 17.2)', () => {
  it('BloodAsset and every BloodPreset image', () => {
    const one = render(<BloodAsset kind="smear" rotate={10} scale={1} />)
    const img = one.container.querySelector('img')
    expect(img?.getAttribute('aria-hidden')).toBe('true')
    expect(img?.getAttribute('alt')).toBe('')
    one.unmount()
    for (const name of Object.keys(BLOOD_PRESETS) as (keyof typeof BLOOD_PRESETS)[]) {
      const { container, unmount } = render(<BloodPreset name={name} />)
      container.querySelectorAll('img').forEach((el) => {
        expect(el.getAttribute('aria-hidden')).toBe('true')
        expect(el.getAttribute('alt')).toBe('')
      })
      expect(container.querySelectorAll('img').length).toBe(BLOOD_PRESETS[name].length)
      unmount()
    }
  })

  it.each(['lucia', 'martha', 'investigator'] as TrialId[])('Bulletin ornament for %s', (owner) => {
    const { container } = render(<Bulletin owner={owner} number={3} />)
    const ornaments = container.querySelectorAll('.am-bulletin__ornament')
    expect(ornaments.length).toBe(1)
    ornaments.forEach((el) => expect(el.getAttribute('aria-hidden')).toBe('true'))
  })

  it.each(TRIAL_DOORS)('door fallback SVG and scrim for $id', (door) => {
    const { container } = render(<DoorCover door={door} />)
    fireEvent.error(container.querySelector('img') as HTMLImageElement)
    const svg = container.querySelector('svg')
    expect(svg?.getAttribute('aria-hidden')).toBe('true')
    expect(container.querySelector('.am-door-cover__scrim')?.getAttribute('aria-hidden')).toBe('true')
  })

  it('Daylight icons, badges and cover layers', async () => {
    saveSignup(
      'Ada Lovelace',
      {
        fullName: 'Ada Lovelace',
        reason: 'curiosity',
        belonging: 'accepted',
        beyond: 'yes',
        trust: 'earned',
        livesAlone: 'yes',
        emergency: 'no-one',
        notice: 'probably-not',
        bloodType: 'AB',
        ready: 'think-so',
      },
      new Date('2026-12-01T00:51:00'),
    )
    setProgress('trialWon')
    setProgress('mirrorPassed')
    const { container } = renderArchive('/antimeridian/daylight')
    await screen.findByRole('button', { name: 'To morning' }, { timeout: 15000 })
    const svgs = container.querySelectorAll('svg')
    expect(svgs.length).toBeGreaterThan(0)
    svgs.forEach((el) => expect(el.getAttribute('aria-hidden')).toBe('true'))
    container
      .querySelectorAll('.am-daylight__badge, .am-daylight__cover, .am-daylight__white')
      .forEach((el) => expect(el.getAttribute('aria-hidden')).toBe('true'))
  })
})

describe('no new network or analytics calls (17.5, 17.7)', () => {
  // Allowed: model loading for the optional local webcam sign of the cross.
  const ALLOWED = [/features[\\/]archive[\\/]camera[\\/]/, /MirrorCamera[\\/]/, /\.test\.tsx?$/]
  const PATTERN = /\bfetch\s*\(|sendBeacon|XMLHttpRequest|\banalytics\b|gtag\(|plausible|new WebSocket/i

  function walk(dir: string): string[] {
    return readdirSync(dir).flatMap((name) => {
      const full = join(dir, name)
      if (statSync(full).isDirectory()) return walk(full)
      return /\.(ts|tsx)$/.test(name) ? [full] : []
    })
  }

  it('finds none in src outside the allowed model-loading code', () => {
    const src = resolve(__dirname, '..', '..')
    const offenders = walk(src)
      .filter((f) => !ALLOWED.some((re) => re.test(f)))
      .filter((f) => PATTERN.test(readFileSync(f, 'utf8')))
      .map((f) => relative(src, f))
    expect(offenders).toEqual([])
  })
})

describe('join first and judge mode (17.9)', () => {
  it('redirects an unjoined player from an archive route to /join', async () => {
    renderArchive('/antimeridian/daylight')
    await vi.waitFor(() => expect(screen.getByTestId('where')).toHaveTextContent('/join'), { timeout: 10000 })
  })

  it('lets ?demo=1 bypass the redirect and records no name', async () => {
    renderArchive('/antimeridian?demo=1')
    await screen.findByRole('heading', { level: 1 }, { timeout: 15000 })
    expect(screen.getByTestId('where')).toHaveTextContent('/antimeridian')
    expect(window.sessionStorage.getItem('meridian.fullName')).toBeNull()
  })
})

describe("Martha's content and scripture carry no blood (17.11, 17.13)", () => {
  it('has an empty blood preset', () => {
    expect(BLOOD_PRESETS.martha).toHaveLength(0)
  })

  it("renders Martha's page with no blood or atmosphere marks", () => {
    const { container } = render(
      <MemoryRouter>
        <ShardsProvider>
          <MarthaPage onClose={() => undefined} />
        </ShardsProvider>
      </MemoryRouter>,
    )
    expect(container.querySelectorAll('.am-blood, [class*="am-atmo"], img')).toHaveLength(0)
  })

  it('never uses blood words in her copy', () => {
    const text = JSON.stringify([MARTHA_CLUES, MARTHA_PAGE_COPY])
    expect(text).not.toMatch(/\bblood|bloody\b/i)
  })

  it('renders scripture with no blood image', () => {
    const { container } = render(<Scripture verse={VERSES.ruth1_16} />)
    expect(container.querySelectorAll('.am-blood, [class*="am-atmo"], img')).toHaveLength(0)
  })
})

describe('scripture text unchanged (17.14, 17.15)', () => {
  it('every archive verse equals the independent KJV fixture', () => {
    expect(VERSES).toEqual(VERSES_FIXTURE)
  })

  it("Lucia's reference texts are exact KJV; her only misquote is the option 'set'", () => {
    const expected: Record<string, string> = {
      'Proverbs 3:5': 'Trust in the LORD with all thine heart; and lean not unto thine own understanding.',
      'James 2:17': 'Even so faith, if it hath not works, is dead, being alone.',
      'Psalm 46:1': 'God is our refuge and strength, a very present help in trouble.',
      'Philippians 4:13': 'I can do all things through Christ which strengtheneth me.',
      'Isaiah 55:8': 'For my thoughts are not your thoughts, neither are your ways my ways, saith the LORD.',
      'Romans 8:28':
        'And we know that all things work together for good to them that love God, to them who are the called according to his purpose.',
      'Ecclesiastes 3:1': 'To every thing there is a season, and a time to every purpose under the heaven:',
      'Job 37:5': 'God thundereth marvellously with his voice; great things doeth he, which we cannot comprehend.',
    }
    const seen: Record<string, string> = {}
    for (const q of LUCIA_QUESTIONS) Object.assign(seen, q.referenceTexts ?? {})
    expect(seen).toEqual(expected)
    // The "truth shall ___ you free" question was removed; the misquote now lives on her warning card.
    expect(LUCIA_QUESTIONS.find((q) => q.question.includes('truth shall'))).toBeUndefined()
    expect(LUCIA_COPY.warning).toContain('the truth shall set you free')
  })
})
