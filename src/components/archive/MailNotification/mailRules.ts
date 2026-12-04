import { mailContent } from '../../../content/archive/mail'

const ARCHIVE_BASE = '/antimeridian'

function normalise(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}

/**
 * Blocked_Screens hold the Mail_Notification (Requirement 11.7): the reveal, the
 * game pages, the Mirror Room and Daylight (which hosts the jumpscare).
 */
export function isBlockedScreen(pathname: string): boolean {
  const path = normalise(pathname)
  if (path === '/reveal') return true
  if (path === `${ARCHIVE_BASE}/mirror-room`) return true
  if (path === `${ARCHIVE_BASE}/daylight`) return true
  return path.startsWith(`${ARCHIVE_BASE}/way-out/`)
}

export interface MailRecipient {
  /** The "To" header: address, else first name, else "you" (Requirement 11.19). */
  readonly to: string
  /** The name used in the body: first name, else "you" (Requirement 11.21). */
  readonly bodyName: string
}

/** Resolves the header and body names through one fallback chain. */
export function resolveMailRecipient(
  email: string | undefined,
  firstName: string | undefined,
): MailRecipient {
  const name = (firstName ?? '').trim()
  const address = (email ?? '').trim()
  const bodyName = name !== '' ? name : mailContent.toFallback
  return { to: address !== '' ? address : bodyName, bodyName }
}
