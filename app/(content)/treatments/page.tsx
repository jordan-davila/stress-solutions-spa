import { HeroSubpage } from '@blocks/hero-subpage'
import { Ticker } from '@blocks/ticker'
import { TreatmentsList } from '@blocks/treatments-list'
import { Faq } from '@blocks/faq'

export default function TreatmentsPage() {
  return (
    <main>
      <HeroSubpage
        title={
          <>
            <span className="font-display">Our </span>
            <span className="font-serif italic">Treatments</span>
          </>
        }
        description="Explore our full range of therapeutic services."
      />
      <Ticker />
      <TreatmentsList />
      <Faq />
      <Ticker />
    </main>
  )
}
