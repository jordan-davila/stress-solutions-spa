import { Treatments } from '@blocks/treatments'
import { Ticker } from '@blocks/ticker'
import { Timeline } from '@blocks/timeline'
import { Team } from '@blocks/team'
import { Offer } from '@blocks/offer'

export default function AboutPage() {
  return (
    <main>
      <Treatments bg="yellow" />
      <Ticker />
      <Timeline />
      <Team />
      <Offer />
      <Ticker />
    </main>
  )
}
