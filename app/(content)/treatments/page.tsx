import { HeroSubpage } from '@blocks/hero-subpage'
import { Ticker } from '@blocks/ticker'
import { TreatmentsList } from '@blocks/treatments-list'
import { Faq } from '@blocks/faq'

export default function TreatmentsPage() {
  return (
    <main>
      <HeroSubpage />
      <Ticker />
      <TreatmentsList />
      <Faq />
      <Ticker />
    </main>
  )
}
