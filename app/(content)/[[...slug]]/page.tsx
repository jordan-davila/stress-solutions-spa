import { HeroHome } from '@blocks/hero-home'
import { Ticker } from '@blocks/ticker'
import { About } from '@blocks/about'
import { Treatments } from '@blocks/treatments'
import { Pricing } from '@blocks/pricing'
import { Testimonials } from '@blocks/testimonials'
import { Offer } from '@blocks/offer'

export default function Page() {
  return (
    <main>
      <HeroHome />
      <Ticker />
      <About />
      <Ticker />
      <Treatments />
      <Pricing />
      <Testimonials />
      <Offer />
      <Ticker />
    </main>
  )
}
