import { Children, useState } from 'react'
import type { ReactNode } from 'react'
import './Ornaments.css'

export interface EmptyFrameProps {
  className?: string
  /** CSS aspect-ratio of the opening, e.g. "3 / 4". */
  ratio: string
  /** Read out in place of the picture. */
  label: string
  /** Optional picture. If it fails to load, the void placeholder is shown. */
  image?: string
  imageAlt?: string
  /** When given, the image is lazy-loaded with intrinsic dimensions. */
  imageWidth?: number
  imageHeight?: number
  children?: ReactNode
}

/** A gilded picture frame. Shows `image` when it loads, otherwise an empty void. */
export function EmptyFrame({ className, ratio, label, image, imageAlt, imageWidth, imageHeight, children }: EmptyFrameProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const showImage = image !== undefined && image !== '' && failedSrc !== image
  // role="img" hides its children from screen readers, so drop it when the frame holds a control.
  const hasInteractiveChildren = Children.toArray(children).length > 0

  return (
    <div
      className={['am-gilt', 'am-empty-frame', className].filter(Boolean).join(' ')}
      {...(hasInteractiveChildren ? {} : { role: 'img', 'aria-label': label })}
    >
      <div className="am-empty-frame__mat">
        <div className="am-brass am-empty-frame__brass">
          <div
            className={['am-empty-frame__opening', showImage ? '' : 'am-frame-void']
              .filter(Boolean)
              .join(' ')}
            style={{ aspectRatio: ratio }}
          >
            {showImage ? (
              <img
                className="am-empty-frame__image"
                src={image}
                alt={imageAlt ?? ''}
                width={imageWidth}
                height={imageHeight}
                loading={imageWidth !== undefined ? 'lazy' : undefined}
                onError={() => setFailedSrc(image)}
              />
            ) : null}
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
