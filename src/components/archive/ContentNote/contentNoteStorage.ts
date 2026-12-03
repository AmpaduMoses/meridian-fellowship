import { CONTENT_NOTE } from '../../../content/archive/shell'
import { safeSession } from '../../../features/storage/safeStorage'

export function hasSeenContentNote(): boolean {
  return safeSession.get(CONTENT_NOTE.storageKey) === '1'
}

export function rememberContentNote(): void {
  safeSession.set(CONTENT_NOTE.storageKey, '1')
}
