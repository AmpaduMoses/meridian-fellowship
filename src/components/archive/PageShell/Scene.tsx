import { cx } from '../../../features/archive/cx'
import './PageShell.css'

export interface SceneProps {
  /** Image path. When absent, a CSS gradient placeholder of the same size is drawn. */
  src?: string
  /** True for the one scene visible when the page opens. */
  priority?: boolean
  /** Mirrored and fading in from the top, for the foot of a page. */
  rise?: boolean
  className?: string
}

/** Decorative still life framing a section edge. The parent must be `position: relative; isolation: isolate`. */
export function Scene({ src, priority = false, rise = false, className }: SceneProps) {
  return (
    <div aria-hidden="true" className={cx('am-scene', rise ? 'am-scene--rise' : 'am-scene--top', className)}>
      {src ? (
        <img
          src={src}
          alt=""
          width={1920}
          height={1088}
          {...(priority ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })}
          className={cx('am-scene__img', rise ? 'am-scene-rise am-scene__img--mirror' : 'am-scene-fade')}
        />
      ) : (
        <div className={cx('am-scene__placeholder', rise ? 'am-scene-rise' : 'am-scene-fade')} />
      )}
      <div className="am-scene-calm am-scene__calm" />
    </div>
  )
}
