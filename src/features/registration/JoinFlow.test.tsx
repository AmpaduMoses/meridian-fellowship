import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { SIGNUP_QUESTIONS, signupWelcome } from '../../content/signup'
import JoinPage from '../../pages/JoinPage'
import { readAnswers, readFirstName, readFullName, readJoinedAt } from './storage'

const reduced = { value: false }
vi.mock('framer-motion', async (importOriginal) => {
  const actual = await importOriginal<typeof import('framer-motion')>()
  return { ...actual, useReducedMotion: () => reduced.value }
})

function Where() {
  return <p data-testid="where">{useLocation().pathname}</p>
}

function renderJoin(state?: unknown) {
  return render(
    <MemoryRouter initialEntries={[{ pathname: '/join', state }]}>
      <Where />
      <Routes>
        <Route path="/join" element={<JoinPage />} />
        <Route path="/reveal" element={<p>reveal</p>} />
      </Routes>
    </MemoryRouter>,
  )
}

/** Answers questions 2 to `last` (1-based) by picking the first option each time. */
async function answerFirstOptions(user: ReturnType<typeof userEvent.setup>, from: number, last: number) {
  for (let n = from; n <= last; n++) {
    const q = SIGNUP_QUESTIONS[n - 1]
    await user.click(screen.getByRole('button', { name: q.options[0].label }))
  }
}

async function startAndNameThem(user: ReturnType<typeof userEvent.setup>, name = 'Ada Lovelace') {
  await user.click(screen.getByRole('button', { name: 'Begin' }))
  await user.type(screen.getByLabelText('Full name'), name)
  await user.click(screen.getByRole('button', { name: 'Continue' }))
}

beforeEach(() => {
  window.sessionStorage.clear()
  reduced.value = false
})

afterEach(() => {
  vi.useRealTimers()
})

describe('join flow', () => {
  it('opens with John 15:16 and a Begin button', () => {
    renderJoin()
    expect(screen.getByText(signupWelcome.verse)).toBeInTheDocument()
    expect(signupWelcome.verse).toBe('Ye have not chosen me, but I have chosen you.')
    expect(screen.getByText('John 15:16')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Begin' })).toBeInTheDocument()
  })

  it('shows the calm note when sent here from the archive', () => {
    renderJoin({ notice: 'Membership is required.' })
    expect(screen.getByRole('status')).toHaveTextContent('Membership is required.')
  })

  it('has ten questions that match the concept bible table', () => {
    expect(SIGNUP_QUESTIONS).toHaveLength(10)
    expect(SIGNUP_QUESTIONS.map((q) => q.options.map((o) => o.label))).toEqual([
      [],
      ['Curiosity', 'A friend invited me', 'Looking for community', 'Not sure yet'],
      ['Accepted as I am', 'People who need me', 'Never alone again'],
      ['Yes', 'Sometimes', 'No'],
      ['Yes, completely', 'If they earned it', 'No'],
      ['Yes', 'No'],
      ['Family', 'A friend', 'No one'],
      ['Of course', 'Maybe', 'Probably not'],
      ['A', 'B', 'AB', 'O', "Don't know"],
      ['Yes', 'I think so', 'No'],
    ])
  })

  it('shows "Step 01 of 10" with the full-name question first', async () => {
    const user = userEvent.setup()
    renderJoin()
    await user.click(screen.getByRole('button', { name: 'Begin' }))
    expect(screen.getByText('Step 01 of 10', { selector: '.join__sr' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: "What's your full name?" })).toBeInTheDocument()
  })

  it('does not accept an empty name', async () => {
    const user = userEvent.setup()
    renderJoin()
    await user.click(screen.getByRole('button', { name: 'Begin' }))
    await user.click(screen.getByRole('button', { name: 'Continue' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Please enter a name to continue.')
    expect(screen.getByText('Step 01 of 10', { selector: '.join__sr' })).toBeInTheDocument()
  })

  it('saves the answers to sessionStorage only and goes to the Reveal', async () => {
    const user = userEvent.setup()
    const fetchSpy = vi.fn()
    vi.stubGlobal('fetch', fetchSpy)
    renderJoin()
    await startAndNameThem(user)
    await answerFirstOptions(user, 2, 9)
    expect(screen.getByText('Step 10 of 10', { selector: '.join__sr' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'I think so' }))

    expect(screen.getByTestId('where')).toHaveTextContent('/reveal')
    expect(readFullName()).toBe('Ada Lovelace')
    expect(readFirstName()).toBe('Ada')
    expect(window.sessionStorage.getItem('meridian.playerName')).toBe('Ada')
    const answers = readAnswers()
    expect(answers?.fullName).toBe('Ada Lovelace')
    expect(answers?.reason).toBe('curiosity')
    expect(answers?.bloodType).toBe('A')
    expect(answers?.ready).toBe('think-so')
    const joined = readJoinedAt()
    expect(joined).toBeInstanceOf(Date)
    expect(Math.abs((joined?.getTime() ?? 0) - Date.now())).toBeLessThan(60_000)
    expect(fetchSpy).not.toHaveBeenCalled()
    vi.unstubAllGlobals()
  })
})

describe('the runaway "No"', () => {
  async function toQuestionTen(user: ReturnType<typeof userEvent.setup>) {
    renderJoin()
    await startAndNameThem(user)
    await answerFirstOptions(user, 2, 9)
  }

  it('slides away when the cursor comes near and can never be chosen', async () => {
    const user = userEvent.setup()
    await toQuestionTen(user)
    const no = screen.getByRole('button', { name: 'No' })
    expect(no.style.transform).toBe('translate(0px, 0px)')
    await user.hover(no)
    expect(no.style.transform).not.toBe('translate(0px, 0px)')
    await user.click(no)
    expect(screen.getByTestId('where')).toHaveTextContent('/join')
    expect(readFullName()).toBeUndefined()
    expect(readAnswers()).toBeUndefined()
  })

  it('moves keyboard focus from "No" to "I think so"', async () => {
    const user = userEvent.setup()
    await toQuestionTen(user)
    const no = screen.getByRole('button', { name: 'No' })
    act(() => no.focus())
    expect(screen.getByRole('button', { name: 'I think so' })).toHaveFocus()
  })
})

describe('SUBJECT RECORD 007 flash', () => {
  it('flashes once at step 7, for under 250ms', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    renderJoin()
    await startAndNameThem(user)
    await answerFirstOptions(user, 2, 6)
    expect(screen.getByText('Step 07 of 10', { selector: '.join__sr' })).toBeInTheDocument()
    const visible = () => document.querySelector('.join__step [aria-hidden="true"]')?.textContent
    expect(visible()).toBe('Step 07 of 10')
    act(() => {
      vi.advanceTimersByTime(750)
    })
    expect(visible()).toBe('SUBJECT RECORD 007')
    act(() => {
      vi.advanceTimersByTime(260)
    })
    expect(visible()).toBe('Step 07 of 10')
  })

  it('is skipped with reduced motion', async () => {
    reduced.value = true
    vi.useFakeTimers({ shouldAdvanceTime: true })
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    renderJoin()
    await startAndNameThem(user)
    await answerFirstOptions(user, 2, 6)
    act(() => {
      vi.advanceTimersByTime(1500)
    })
    expect(document.querySelector('.join__step [aria-hidden="true"]')?.textContent).toBe('Step 07 of 10')
    expect(screen.queryByText('SUBJECT RECORD 007')).toBeNull()
  })
})
