/**
 * Syntactic email check. Trimmed value, no whitespace, exactly one "@",
 * non-empty local part, and a domain with a dot and no empty labels.
 */
export function isEmailLike(value: string): boolean {
  const v = value.trim()
  if (v.length === 0 || /\s/.test(v)) return false
  const parts = v.split('@')
  if (parts.length !== 2) return false
  const [local, domain] = parts
  if (local.length === 0 || domain.length === 0) return false
  const labels = domain.split('.')
  return labels.length >= 2 && labels.every((label) => label.length > 0)
}
