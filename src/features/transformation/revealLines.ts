import {
  REVEAL_LIVES_ALONE,
  REVEAL_NOTICE,
  fillTemplate,
  revealContent as copy,
} from '../../content/signup'

/**
 * The four reveal lines: Isaiah 43:1 with the first name, the Q6 line, the Q8 line,
 * then the welcome. A line for an unanswered question is skipped.
 */
export function buildRevealLines(
  firstName: string,
  answers: Readonly<Record<string, string>> | undefined,
): string[] {
  const values = { firstName }
  const lines: string[] = [fillTemplate(copy.nameLine, values)]
  const lives = answers?.livesAlone ? REVEAL_LIVES_ALONE[answers.livesAlone] : undefined
  if (lives) lines.push(lives)
  const notice = answers?.notice ? REVEAL_NOTICE[answers.notice] : undefined
  if (notice) lines.push(notice)
  lines.push(fillTemplate(copy.welcomeLine, values))
  return lines
}
