/** Longer names print smaller, so three or four names still fit the card and the certificate. */
export function nameLength(fullName: string): 'long' | 'very-long' | undefined {
  const n = fullName.trim().length
  if (n > 32) return 'very-long'
  if (n > 20) return 'long'
  return undefined
}
