import React from 'react'
import { PrayerForm } from '../components/Prayer/PrayerForm'
import { PrayerWall } from '../components/Prayer/PrayerWall'
import { prayerPageContent } from '../content/prayer'
import { readPrayer, type PlayerPrayer } from '../features/prayer/prayerStorage'
import { isBound } from '../features/registration/storage'
import '../components/Prayer/Prayer.css'
import './PrayerPage.css'

/** The light-side prayer wall at /prayer. Reads the saved prayer and bound state once. */
const PrayerPage = (): React.ReactElement => {
  const [prayer, setPrayer] = React.useState<PlayerPrayer | undefined>(() => readPrayer())
  const [bound] = React.useState<boolean>(() => isBound())

  return (
    <section className="prayer-page">
      <header className="prayer-page__header">
        <h1 className="prayer-page__title">{prayerPageContent.title}</h1>
        <p className="prayer-page__intro quote-italic">{prayerPageContent.intro}</p>
      </header>
      <PrayerForm onSubmitted={setPrayer} />
      <PrayerWall playerPrayer={prayer} bound={bound} />
    </section>
  )
}

export default PrayerPage
