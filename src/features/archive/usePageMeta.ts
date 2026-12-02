import { useEffect } from 'react'

const TITLE_SUFFIX = ' — The Antimeridian'

/**
 * Sets the document title and meta description for an archive page and
 * restores both previous values on cleanup.
 */
export function usePageMeta(title: string, description: string): void {
  useEffect(() => {
    const previousTitle = document.title
    document.title = `${title}${TITLE_SUFFIX}`

    let meta = document.head.querySelector<HTMLMetaElement>('meta[name="description"]')
    let created = false
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
      created = true
    }
    const previousDescription = meta.getAttribute('content')
    meta.setAttribute('content', description)

    return () => {
      document.title = previousTitle
      if (created) {
        meta.remove()
      } else if (previousDescription === null) {
        meta.removeAttribute('content')
      } else {
        meta.setAttribute('content', previousDescription)
      }
    }
  }, [title, description])
}
