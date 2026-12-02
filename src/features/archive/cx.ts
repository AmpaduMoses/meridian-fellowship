export type ClassValue = string | false | null | undefined

/** Joins truthy class names with a single space. */
export function cx(...parts: ClassValue[]): string {
  return parts.filter((p): p is string => typeof p === 'string' && p.length > 0).join(' ')
}
