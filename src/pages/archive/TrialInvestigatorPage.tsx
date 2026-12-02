import { WinnableTrial } from '../../components/archive/Trial/WinnableTrial'
import { INVESTIGATOR_QUESTIONS, TRIAL_DOORS } from '../../content/archive/trials'

const TITLE = TRIAL_DOORS.find((d) => d.id === 'investigator')?.title ?? ''

export default function TrialInvestigatorPage() {
  return (
    <WinnableTrial owner="investigator" title={TITLE} questions={INVESTIGATOR_QUESTIONS} />
  )
}
