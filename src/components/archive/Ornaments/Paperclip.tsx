import './Ornaments.css'

export interface PaperclipProps {
  className?: string
}

export function Paperclip({ className }: PaperclipProps) {
  return (
    <svg
      viewBox="0 0 24 60"
      className={['am-paperclip', className].filter(Boolean).join(' ')}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M17 14V44A6 6 0 0 1 5 44V10A4.5 4.5 0 0 1 14 10V40A1.8 1.8 0 0 1 10.4 40V16"
        stroke="color-mix(in oklab, var(--am-foreground) 55%, var(--am-stone))"
      />
    </svg>
  )
}
