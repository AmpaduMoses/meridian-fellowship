import { failNoteContent } from '../../content/failNote'

export type LookAroundId = 'testimonial' | 'members' | 'vigil' | 'prayer'

export type LookAroundAction =
  | 'scroll-testimonial'
  | 'scroll-members'
  | 'scroll-vigil'
  | 'open-prayer'

export interface LookAroundItem {
  readonly id: LookAroundId
  readonly label: string
  readonly action: LookAroundAction
}

/**
 * Look_Around_List in fixed order: testimonial, members, vigil, prayer
 * (only when the player left a prayer). Lucia's scratched door is not listed:
 * the player finds it only by going back to the Way Out the normal way.
 */
export function buildLookAroundList(hasPrayer: boolean): readonly LookAroundItem[] {
  const { items } = failNoteContent
  const list: LookAroundItem[] = [
    { id: 'testimonial', label: items.testimonial, action: 'scroll-testimonial' },
    { id: 'members', label: items.members, action: 'scroll-members' },
    { id: 'vigil', label: items.vigil, action: 'scroll-vigil' },
  ]
  if (hasPrayer) {
    list.push({ id: 'prayer', label: items.prayer, action: 'open-prayer' })
  }
  return list
}
