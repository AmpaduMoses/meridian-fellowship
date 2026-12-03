import { DREAD_LINES } from '../../../content/archive/trials'

export type DreadOwner = 'martha' | 'investigator'

export interface DreadLineResult {
  readonly text: string
  readonly stamp: boolean
}

/** The dread line for a 1-based question number, or null when there is none (questions 1 and 2). */
export function dreadLine(owner: DreadOwner, question: number): DreadLineResult | null {
  const line = DREAD_LINES[owner].find((l) => l.question === question)
  return line ? { text: line.text, stamp: line.stamp === true } : null
}
