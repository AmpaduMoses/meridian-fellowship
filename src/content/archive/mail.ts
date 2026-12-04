/** Hidden in-site email for newsletter subscribers (Requirement 11.26). */

export interface MailContent {
  readonly notificationTitle: string
  readonly notificationSender: string
  readonly dismissLabel: string
  readonly dialogTitleBar: string
  readonly fromLabel: string
  readonly from: string
  readonly toLabel: string
  readonly subjectLabel: string
  readonly subject: string
  body(firstName: string): string
  readonly signed: string
  readonly closeLabel: string
  readonly toFallback: string
}

export const mailContent: MailContent = {
  notificationTitle: '1 new message',
  notificationSender: 'The Meridian Messenger',
  dismissLabel: 'Dismiss message',
  dialogTitleBar: 'Inbox: The Meridian Messenger',
  fromLabel: 'From',
  from: 'Pastor Elias Wren',
  toLabel: 'To',
  subjectLabel: 'Subject',
  subject: 'We noticed you were reading.',
  body: (firstName: string): string =>
    `${firstName}, thank you for subscribing. We see you've found the older files. Most people never look that far. There's no need to be frightened; we only want to know you better. Your seat is saved for Friday.`,
  signed: 'E.W.',
  closeLabel: 'Close',
  toFallback: 'you',
}

/** Session keys (Requirement 11.1, 11.8). */
export const SUBSCRIBED_KEY = 'meridian.subscribed'
export const MAIL_SHOWN_KEY = 'meridian.mailShown'

/** The soft chime reuses an existing clip, played at very low volume (Requirement 11.13). */
export const MAIL_CHIME_SRC = '/audio/flip-sting.mp3'
export const MAIL_CHIME_VOLUME = 0.08

/** Notification triggers (Requirement 11.6). */
export const MAIL_TRIGGER = {
  pagesOpened: 3,
  secondsInArchive: 90,
} as const
