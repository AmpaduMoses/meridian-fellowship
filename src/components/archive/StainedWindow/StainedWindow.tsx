import { useId, useMemo } from 'react'
import { PANELS } from '../../../content/archive/panels'
import { cx } from '../../../features/archive/cx'
import { windowProgress } from '../../../features/archive/rules/shatteredWindow'
import {
  ARCH,
  CANDLES,
  DUST,
  OCULI,
  PW,
  SILL,
  SPLINTERS,
  VIEW_HEIGHT,
  VIEW_WIDTH,
  buildGeometry,
  quarries,
  remnants,
  type Geo,
} from './geometry'
import './StainedWindow.css'

export interface StainedWindowProps {
  /** Ids of the panels whose shards have been recovered. */
  found: ReadonlySet<string>
  /** True once all six panels are back; lights the oculi. */
  restored: boolean
  className?: string
}

function shade(g: Geo, s: number): string {
  const col = g.panel.color
  if (s === 1) return `color-mix(in oklab, ${col} 70%, var(--am-foreground))`
  if (s === 2) return `color-mix(in oklab, ${col} 62%, var(--am-abyss))`
  if (s === 3) return g.accent
  if (s === 5) return 'var(--am-glass-amber)'
  return col
}

const GEOMETRY = buildGeometry()
const GLASS = GEOMETRY.map((g) => ({ g, cells: quarries(g), jags: remnants(g) }))

export function StainedWindow({ found, restored, className }: StainedWindowProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const id = (name: string): string => `sw-${uid}-${name}`
  const ref = (name: string): string => `url(#${id(name)})`
  const { recovered, total } = useMemo(() => windowProgress(found), [found])
  const names = PANELS.map((p) => p.name).join(', ')

  return (
    <svg
      viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      className={cx('am-sw', className)}
      role="img"
      aria-label={`A shattered Gothic window of six tall empty panels: ${names}. ${recovered} of ${total} panels restored.`}
    >
      <defs>
        <radialGradient id={id('void')} cx="50%" cy="62%" r="75%">
          <stop offset="0%" stopColor="var(--am-primary)" stopOpacity="0.42" />
          <stop offset="55%" stopColor="var(--am-primary)" stopOpacity="0.1" />
          <stop offset="100%" stopColor="var(--am-abyss)" />
        </radialGradient>
        <radialGradient id={id('flame')} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--am-candle)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="var(--am-candle)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id('sheen')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--am-foreground)" stopOpacity="0.35" />
          <stop offset="45%" stopColor="var(--am-foreground)" stopOpacity="0" />
        </linearGradient>
        <filter id={id('bloom')} x="-60%" y="-30%" width="220%" height="160%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
        {GEOMETRY.map((g) => (
          <g key={g.panel.id}>
            <clipPath id={id(`clip-${g.panel.id}`)}>
              <path d={g.d} />
            </clipPath>
            <linearGradient id={id(`beam-${g.panel.id}`)} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={g.panel.color} stopOpacity="0.5" />
              <stop offset="100%" stopColor={g.panel.color} stopOpacity="0" />
            </linearGradient>
          </g>
        ))}
      </defs>

      {/* Stone tracery and frame */}
      <path
        d={ARCH}
        fill="color-mix(in oklab, var(--am-stone) 62%, var(--am-abyss))"
        stroke="var(--am-gold)"
        strokeWidth="16"
        strokeLinejoin="round"
      />
      <path d={ARCH} fill="none" stroke="var(--am-gold-bright)" strokeWidth="1.5" opacity="0.7" />

      {/* Coloured light spilling from recovered panels */}
      {GEOMETRY.map((g) => (
        <path
          key={g.panel.id}
          d={g.d}
          fill={g.panel.color}
          filter={ref('bloom')}
          className="am-sw-fade am-sw-fade--bloom"
          data-on={found.has(g.panel.id)}
        />
      ))}

      {OCULI.map(([cx0, cy0, r]) => (
        <g key={cx0}>
          <circle cx={cx0} cy={cy0} r={r} fill={ref('void')} stroke="var(--am-gold)" strokeWidth="6" />
          <circle
            cx={cx0}
            cy={cy0}
            r={r - 3}
            fill="var(--am-glass-amber)"
            className="am-sw-fade am-sw-fade--oculus"
            data-on={restored}
          />
        </g>
      ))}

      {/* The six lancets */}
      {GLASS.map(({ g, cells, jags }) => {
        const got = found.has(g.panel.id)
        return (
          <g key={g.panel.id} data-panel={g.panel.id} data-restored={got}>
            <path d={g.d} fill="var(--am-abyss)" />
            <path
              d={g.d}
              fill={ref('void')}
              className="am-shard"
              style={{ animationDelay: `${g.i * 0.7}s` }}
            />

            {/* Broken: jagged remnants with red light in the cracks */}
            <g
              clipPath={ref(`clip-${g.panel.id}`)}
              className="am-sw-fade am-sw-fade--broken"
              data-on={!got}
            >
              <g
                fill={`color-mix(in oklab, ${g.panel.color} 30%, var(--am-abyss))`}
                stroke="var(--am-blood)"
                strokeWidth="1.6"
                strokeLinejoin="round"
                className="am-shard am-sw-jags"
                style={{ animationDelay: `${g.i * 0.55}s` }}
              >
                {jags.map((p) => (
                  <polygon key={p} points={p} />
                ))}
              </g>
            </g>

            {/* Recovered: vivid quarries, medallion and sheen */}
            <g
              clipPath={ref(`clip-${g.panel.id}`)}
              className="am-sw-fade am-sw-fade--glass"
              data-on={got}
            >
              <g stroke="var(--am-abyss)" strokeWidth="2.5" strokeLinejoin="round">
                {cells.map((c) => (
                  <polygon key={c.points} points={c.points} fill={shade(g, c.shade)} />
                ))}
              </g>
              <path
                d={g.d}
                fill="none"
                stroke={`color-mix(in oklab, ${g.panel.color} 55%, var(--am-foreground))`}
                strokeWidth="22"
              />
              <path
                d={g.d}
                fill="none"
                stroke="var(--am-abyss)"
                strokeWidth="2.5"
                transform={`translate(${g.cx} ${g.cy}) scale(0.86 0.95) translate(${-g.cx} ${-g.cy})`}
              />
              <g transform={`translate(${g.cx} ${g.cy + 24})`} stroke="var(--am-abyss)" strokeWidth="3">
                <circle r="50" fill={`color-mix(in oklab, ${g.panel.color} 45%, var(--am-foreground))`} />
                <circle r="35" fill={g.accent} />
                <circle r="14" fill="var(--am-foreground)" />
              </g>
              <path d={g.d} fill={ref('sheen')} />
            </g>
          </g>
        )
      })}

      {/* Panel names, on small plates at the foot of each frame */}
      {GEOMETRY.map((g) => (
        <g key={g.panel.id} data-panel-title={g.panel.id}>
          <rect
            x={g.x + 9}
            y={SILL - 44}
            width={PW - 18}
            height="30"
            fill="var(--am-abyss)"
            fillOpacity="0.82"
            stroke="var(--am-gold)"
            strokeWidth="1"
          />
          <text
            x={g.cx}
            y={SILL - 24}
            textAnchor="middle"
            fontSize="14"
            fill="var(--am-gold-bright)"
            style={{ fontFamily: 'var(--am-font-type)' }}
          >
            {g.panel.name}
          </text>
        </g>
      ))}

      {/* Lead */}
      <g fill="none" strokeLinejoin="round">
        {GEOMETRY.map((g) => (
          <path key={g.panel.id} d={g.d} stroke="var(--am-gold)" strokeWidth="8" />
        ))}
        {GEOMETRY.map((g) => (
          <path key={g.panel.id} d={g.d} stroke="var(--am-gold-bright)" strokeWidth="1.2" opacity="0.65" />
        ))}
      </g>
      <path d="M34 704H1166" stroke="var(--am-gold)" strokeWidth="18" strokeLinecap="round" />
      <path d="M34 698H1166" stroke="var(--am-gold-bright)" strokeWidth="1.2" opacity="0.6" />

      {/* Beams of coloured light on the floor */}
      {GEOMETRY.map((g) => (
        <polygon
          key={g.panel.id}
          points={`${g.x},714 ${g.x + PW},714 ${g.x + PW + 36},860 ${g.x - 36},860`}
          fill={ref(`beam-${g.panel.id}`)}
          className="am-sw-fade am-sw-fade--beam"
          data-on={found.has(g.panel.id)}
        />
      ))}

      {/* Candles */}
      {CANDLES.map(([x, h], i) => (
        <g key={x}>
          <circle
            cx={x}
            cy={850 - h - 12}
            r="54"
            fill={ref('flame')}
            className="am-shard"
            style={{ animationDelay: `${i * 0.6}s` }}
          />
          <rect
            x={x - 7}
            y={850 - h}
            width="14"
            height={h}
            rx="2"
            fill="color-mix(in oklab, var(--am-paper) 78%, var(--am-paper-stain))"
          />
          <path d={`M${x} ${850 - h}v-6`} stroke="var(--am-ink)" strokeWidth="1.5" />
          <ellipse
            cx={x}
            cy={850 - h - 14}
            rx="4.5"
            ry="10"
            fill="var(--am-candle)"
            className="am-shard"
            style={{ animationDelay: `${i * 0.4}s` }}
          />
          <ellipse cx={x} cy={850 - h - 11} rx="2" ry="5" fill="var(--am-foreground)" />
        </g>
      ))}

      {/* Tiny glass splinters left on the stone */}
      {SPLINTERS.map((s) => (
        <polygon
          key={s.points}
          points={s.points}
          fill={s.color}
          className="am-shard"
          style={{ animationDelay: `${s.delay}s`, filter: `drop-shadow(0 0 4px ${s.color})` }}
        />
      ))}

      {/* Dust in the light */}
      <g fill="var(--am-foreground)" className="am-sw-fade am-sw-fade--dust" data-on={restored}>
        {DUST.map((d) => (
          <circle
            key={`${d.x}-${d.y}`}
            cx={d.x}
            cy={d.y}
            r={d.r}
            className="am-dust"
            style={{ animationDelay: `${d.delay}s`, animationDuration: `${d.duration}s` }}
          />
        ))}
      </g>
    </svg>
  )
}
