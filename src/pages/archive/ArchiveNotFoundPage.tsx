import { Link } from 'react-router-dom'
import { PageHeading } from '../../components/archive/PageShell/PageHeading'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import { NOT_FOUND } from '../../content/archive/shell'
import { archivePath } from '../../features/archive/routes'
import { usePageMeta } from '../../features/archive/usePageMeta'

export default function ArchiveNotFoundPage() {
  usePageMeta(NOT_FOUND.metaTitle, NOT_FOUND.metaDescription)
  return (
    <PageShell>
      <PageHeading eyebrow={NOT_FOUND.eyebrow} title={NOT_FOUND.title}>
        {NOT_FOUND.intro}
      </PageHeading>
      <p style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <Link to={archivePath('home')} className="am-btn-rite">
          {NOT_FOUND.homeLabel}
        </Link>
      </p>
    </PageShell>
  )
}
