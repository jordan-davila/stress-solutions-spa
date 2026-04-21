import { HeroSubpage } from '@blocks/hero-subpage'
import { Ticker } from '@blocks/ticker'
import { Timeline } from '@blocks/timeline'
import { Team } from '@blocks/team'
import { Offer } from '@blocks/offer'

export default function AboutPage() {
  return (
    <main>
      <HeroSubpage
        title={
          <>
            <span className="font-display">About </span>
            <span className="font-serif italic">Stress Solutions</span>
          </>
        }
        description="Two decades of dedicated wellness in Watchung, NJ."
      />
      <Ticker />
      <Timeline />
      <Team />
      <Offer />
      <Ticker />
    </main>
  )
}
