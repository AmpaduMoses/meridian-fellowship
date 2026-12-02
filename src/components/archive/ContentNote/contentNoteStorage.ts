import { CONTENT_NOTE } from '../../../content/archive/shell'

export function hasSeenContentNote(): boolean {
  try {
    return window.sessionStorage.getItem(CONTENT_NOTE.storageKey) === '1'
  } catch {
    return false
  }
}

export function rememberContentNote(): void {
  try {
    window.sessionStorage.setItem(CONTENT_NOTE.storageKey, '1')
  } catch {
    /* storage unavailable: the note simply shows again next visit */
  }
}
