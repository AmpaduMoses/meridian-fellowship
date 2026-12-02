import { Link } from 'react-router-dom'
import { archivePath } from '../../../features/archive/routes'
import { BRAND } from '../../../content/archive/shell'
import { Sigil } from '../Ornaments'
import './PageShell.css'

export interface BrandProps {
  /** Morning_Scope shows the light-side name with an upright sigil and no tagline. */
  morning?: boolean
}

/** Inverted sigil, 1px gold divider, name and tagline. Links to the archive home. */
export function Brand({ morning = false }: BrandProps) {
  return (
    <Link to={archivePath('home')} className="am-brand">
      <Sigil inverted={!morning} className="am-brand__sigil" />
      <span className="am-brand__divider" aria-hidden="true" />
      <span className="am-brand__text">
        <span className="am-brand__name">{morning ? BRAND.morningName : BRAND.name}</span>
        {!morning && <span className="am-brand__tagline">{BRAND.tagline}</span>}
      </span>
    </Link>
  )
}
