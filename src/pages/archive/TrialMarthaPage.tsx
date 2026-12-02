import { WinnableTrial } from '../../components/archive/Trial/WinnableTrial'
import { MARTHA_QUESTIONS, TRIAL_DOORS } from '../../content/archive/trials'

const TITLE = TRIAL_DOORS.find((d) => d.id === 'martha')?.title ?? ''

export default function TrialMarthaPage() {
  return <WinnableTrial owner="martha" title={TITLE} questions={MARTHA_QUESTIONS} />
}
