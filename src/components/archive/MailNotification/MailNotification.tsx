import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Mail, X } from 'lucide-react'
import { MAIL_CHIME_SRC, MAIL_CHIME_VOLUME, mailContent } from '../../../content/archive/mail'
import { playClip } from '../../../features/archive/audio/playClip'
import { useSound } from '../../../features/archive/audio/SoundContext'
import { MailDialog } from './MailDialog'
import { useMailTrigger } from './useMailTrigger'
import './MailNotification.css'

export interface MailNotificationProps {
  pathname: string
}

/** The slide-in "1 new message" card. Renders nothing until the trigger is ready. */
export function MailNotification({ pathname }: MailNotificationProps) {
  const { ready, markShown } = useMailTrigger(pathname)
  const { canPlay } = useSound()
  const reduce = useReducedMotion() ?? false
  const [dismissed, setDismissed] = useState(false)
  const [open, setOpen] = useState(false)
  const chimed = useRef(false)
  const canPlayRef = useRef(canPlay)
  useEffect(() => {
    canPlayRef.current = canPlay
  }, [canPlay])

  // Shown once per session: set the flag as soon as the card renders.
  useEffect(() => {
    if (!ready) return
    markShown()
    if (chimed.current) return
    chimed.current = true
    if (canPlayRef.current) playClip(MAIL_CHIME_SRC, MAIL_CHIME_VOLUME)
  }, [ready, markShown])

  if (!ready || dismissed) return null

  return (
    <>
      <motion.div
        className="mail-note"
        initial={reduce ? { opacity: 0 } : { opacity: 0, x: 48 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
        transition={{ duration: reduce ? 0.6 : 0.5, ease: 'easeOut' }}
      >
        <button type="button" className="mail-note__open" onClick={() => setOpen(true)}>
          <Mail className="mail-note__icon" aria-hidden="true" size={22} />
          <span className="mail-note__text">
            <strong className="mail-note__title">{mailContent.notificationTitle}</strong>
            <em className="mail-note__sender">{mailContent.notificationSender}</em>
          </span>
        </button>
        <button
          type="button"
          className="mail-note__dismiss"
          aria-label={mailContent.dismissLabel}
          onClick={() => setDismissed(true)}
        >
          <X aria-hidden="true" size={16} />
        </button>
      </motion.div>
      <MailDialog open={open} onClose={() => setOpen(false)} />
    </>
  )
}

export default MailNotification
