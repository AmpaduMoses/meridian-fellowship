import { useEffect } from 'react'
import { mailContent } from '../../../content/archive/mail'
import { getSubscriberEmail, markMailRead } from '../../../features/newsletter/subscriber'
import { readFirstName } from '../../../features/registration/storage'
import { Modal } from '../../Modal/Modal'
import { LabelledField } from '../LabelledField/LabelledField'
import { resolveMailRecipient } from './mailRules'
import './MailNotification.css'

export interface MailDialogProps {
  open: boolean
  onClose: () => void
}

/**
 * The hidden email as an old desktop mail window. Built on Modal, so it has a
 * focus trap, closes on Escape and returns focus to the opener.
 */
export function MailDialog({ open, onClose }: MailDialogProps) {
  useEffect(() => {
    if (open) markMailRead()
  }, [open])

  const { to, bodyName } = resolveMailRecipient(getSubscriberEmail(), readFirstName())

  return (
    <Modal open={open} title={mailContent.dialogTitleBar} closeLabel={mailContent.closeLabel} onClose={onClose}>
      <div className="mail-dialog">
        <div className="mail-dialog__headers">
          <LabelledField label={mailContent.fromLabel} value={mailContent.from} />
          <LabelledField label={mailContent.toLabel} value={to} />
          <LabelledField label={mailContent.subjectLabel} value={mailContent.subject} />
        </div>
        <p className="mail-dialog__body">{mailContent.body(bodyName)}</p>
        <p className="mail-dialog__signed">{mailContent.signed}</p>
        <button type="button" className="mail-dialog__close" onClick={onClose}>
          {mailContent.closeLabel}
        </button>
      </div>
    </Modal>
  )
}

export default MailDialog
