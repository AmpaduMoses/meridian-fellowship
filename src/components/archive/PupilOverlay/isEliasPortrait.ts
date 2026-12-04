/** True only for the Elias portrait image (any query string). */
export function isEliasPortrait(src: string | undefined): boolean {
  return src !== undefined && /\/images\/dark-elias\.webp(\?|$)/.test(src)
}

