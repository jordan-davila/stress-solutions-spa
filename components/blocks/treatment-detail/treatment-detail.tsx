import Link from 'next/link'
import { Button, Star } from '@ui/components'

export type TreatmentData = {
  name: string
  description: string
  category: string
  price: number
  image: string
  overview: string
}

const addons = [
  { name: 'Aromatherapy', price: 15 },
  { name: 'Collagen Mask', price: 25 },
  { name: 'Hot Oil', price: 25 },
  { name: 'LED Therapy', price: 40 },
]

const benefits = [
  { title: 'Stress Relief', description: 'Calm your body and mind' },
  { title: 'Deep Relaxation', description: 'Improves sleep and balance' },
  { title: 'Better Circulation', description: 'Improves overall wellness' },
  { title: 'Healthy Skin', description: 'Enhances skin hydration' },
  { title: 'Mental Clarity', description: 'Eases mental fatigue' },
  { title: 'Self-Care Time', description: 'Time dedicated just for you' },
]

const pricingBenefits = [
  'Certified Natural Products',
  'Flexible Time Durations',
  'Member Discount Available',
]

export function TreatmentDetail({ treatment }: { treatment: TreatmentData }) {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-yellow pt-40 pb-24">
        <div className="relative z-10 mx-auto max-w-container-max-width px-container-padding">
          <div className="flex flex-col items-center text-center">
            <div className="flex flex-col items-center gap-3">
              <div className="rounded-max bg-white px-2.5 py-1.5 text-eyebrow font-medium text-brown uppercase">
                {treatment.category}
              </div>
              <h1 className="font-display text-h1 text-brown">
                {treatment.name}
              </h1>
              <p className="max-w-[448px] text-body-xl text-brown-70">{treatment.description}</p>
            </div>

            <div className="mt-4 flex items-center gap-2.5">
              <Button asChild variant="brown">
                <Link href="/">Book Now</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="#overview">Learn More</Link>
              </Button>
            </div>

            <img
              src={treatment.image}
              alt={treatment.name}
              className="mt-10 aspect-[4/3] w-full max-w-[800px] rounded-xl border border-brown-15 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Treatment Content */}
      <section className="py-24">
        <div className="mx-auto max-w-[800px] px-container-padding">
          <div className="grid grid-cols-1 gap-10 desktop:grid-cols-[3fr_2fr]">
            {/* Left column */}
            <div className="flex flex-col gap-16" id="overview">
              {/* Overview */}
              <div className="flex flex-col gap-4">
                <h2 className="font-serif text-h3 italic text-brown">
                  Overview
                </h2>
                <p className="max-w-[592px] text-body-md text-brown-70">{treatment.overview}</p>
              </div>

              {/* Add-Ons */}
              <div className="flex flex-col gap-5">
                <h3 className="font-display text-h3 text-brown">
                  Add-Ons
                </h3>
                <div className="grid grid-cols-2 gap-5">
                  {addons.map((addon) => (
                    <div
                      key={addon.name}
                      className="flex items-center gap-3 rounded-m border border-brown-15 p-5"
                    >
                      <Star className="h-6 w-6 shrink-0 text-brown" />
                      <div>
                        <p className="text-body-sm font-medium text-brown uppercase">
                          {addon.name}
                        </p>
                        <p className="text-body-sm font-medium text-brown-70 uppercase">
                          +${addon.price}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why You'll Love It */}
              <div className="flex flex-col gap-5">
                <h3 className="font-display text-h3 text-brown">
                  Why You&apos;ll Love It
                </h3>
                <div className="grid grid-cols-2 gap-x-5 desktop:grid-cols-3">
                  {benefits.map((benefit) => (
                    <div
                      key={benefit.title}
                      className="flex flex-col gap-0.5 border-t border-brown-15 pt-4"
                    >
                      <h4 className="font-display text-h4 text-brown">
                        {benefit.title}
                      </h4>
                      <p className="text-body-sm text-brown-70">{benefit.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Need Guidance? */}
              <div className="flex flex-col gap-5">
                <h3 className="font-display text-h3 text-brown">
                  Need Guidance?
                </h3>
                <div className="flex items-center gap-2.5">
                  <Button asChild variant="brown">
                    <Link href="/">Write Us</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href="/">Call Us</Link>
                  </Button>
                </div>
              </div>
            </div>

            {/* Right column — Pricing sidebar */}
            <div className="desktop:order-none order-first">
              <div className="sticky top-37 overflow-hidden rounded-[24px] border border-brown-15 bg-brown-5">
                {/* Accent line */}
                <div className="absolute top-0 right-0 left-0 h-[2px] bg-brown" />

                {/* Price section */}
                <div className="border-b border-brown-15 p-8">
                  <p className="text-eyebrow font-medium text-brown-70 uppercase">Price:</p>
                  <div className="mt-1 font-display text-body-xl text-brown">
                    ${treatment.price}/hour
                  </div>
                  <Button asChild variant="brown" className="mt-4 w-full justify-center">
                    <Link href="/">Book Now</Link>
                  </Button>
                </div>

                {/* What's Inside section */}
                <div className="p-8">
                  <p className="text-eyebrow font-medium text-brown-70 uppercase">
                    What&apos;s Inside:
                  </p>
                  <div className="mt-3 flex flex-col gap-3">
                    {pricingBenefits.map((benefit) => (
                      <div key={benefit} className="flex items-center gap-2 text-brown">
                        <Star className="h-2.5 w-2.5 shrink-0" />
                        <span className="text-body-sm">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
