export type LedgerNoteKind = 'alone' | 'family'

/**
 * 'family' only when the stored "Do you live alone?" answer is exactly "no".
 * Anything else, including a missing answer, gives 'alone'.
 */
export function ledgerNoteKind(livesAlone: string | undefined): LedgerNoteKind {
  return livesAlone === 'no' ? 'family' : 'alone'
}
