import { Component } from 'react'
import type { ReactNode } from 'react'
import { errorBoundaryContent } from '../../content/errorBoundary'
import './ArchiveErrorBoundary.css'

interface ArchiveErrorBoundaryProps {
  children: ReactNode
}

interface ArchiveErrorBoundaryState {
  hasError: boolean
}

/**
 * Catches render errors and failed lazy chunks under /antimeridian/*.
 * Nothing is reported anywhere. The home link is a plain anchor (full
 * navigation) because router or provider state may be broken.
 */
export class ArchiveErrorBoundary extends Component<
  ArchiveErrorBoundaryProps,
  ArchiveErrorBoundaryState
> {
  state: ArchiveErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ArchiveErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(): void {
    // Intentionally empty: no error reporting.
  }

  render(): ReactNode {
    if (!this.state.hasError) return this.props.children
    return (
      <div className="archive-error" role="alert">
        <p className="archive-error__message">{errorBoundaryContent.message}</p>
        <a className="archive-error__link" href="/">
          {errorBoundaryContent.homeLinkLabel}
        </a>
      </div>
    )
  }
}

export default ArchiveErrorBoundary
