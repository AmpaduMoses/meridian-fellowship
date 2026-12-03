import { judgeContent } from '../../content/judge'
import { safeSession } from '../storage/safeStorage'

export function readJudgeFlag(): boolean {
  return safeSession.get(judgeContent.storageKey) === '1'
}

export function writeJudgeFlag(): void {
  safeSession.set(judgeContent.storageKey, '1')
}
