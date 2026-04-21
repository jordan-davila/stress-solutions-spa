import Link from 'next/link'
import { Button } from '@ui/components'

type PricingTier = {
  name: string
  price: number
  duration: string
  badge: string
  includes: string[]
  addOns: string[]
}

const TIERS: PricingTier[] = [
  {
    name: 'Spa Sampler',
    price: 145,
    duration: '60 min',
    badge: 'Popular',
    includes: ['Swedish Massage (30 min)', 'Mini Facial Express (30 min)'],
    addOns: ['Aromatherapy upgrade available', 'Complimentary herbal tea'],
  },
  {
    name: 'The Getaway',
    price: 240,
    duration: '120 min',
    badge: 'Popular',
    includes: ['Deep Tissue Massage (60 min)', 'European Facial (60 min)'],
    addOns: ['Hot stone upgrade available', '10% off next visit'],
  },
  {
    name: 'The Rejuvenate',
    price: 350,
    duration: '150 min',
    badge: 'Popular',
    includes: ['Hot Stone Massage (60 min)', 'Collagen Facial (60 min)', 'Seasonal Body Scrub (30 min)'],
    addOns: ['15% off all additional services', 'Priority booking'],
  },
]

function PricingCard({ tier }: { tier: PricingTier }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-m border border-border bg-muted">
      {/* Top section */}
      <div className="flex flex-col gap-6 border-b border-border p-8">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-2">
            <h3 className="font-serif text-h3 italic">{tier.name}</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-body-xl font-medium">${tier.price}</span>
              <span className="text-body-xl font-medium opacity-50">/{tier.duration}</span>
            </div>
          </div>
          <span className="rounded-full border border-border px-3 py-1 text-eyebrow font-medium tracking-[0.02em] uppercase">
            {tier.badge}
          </span>
        </div>

        <Button asChild variant="brown" className="w-full justify-center">
          <Link href="/membership">View Package</Link>
        </Button>
      </div>

      {/* Benefits section */}
      <div className="flex flex-col gap-6 p-8">
        <div className="flex flex-col gap-3">
          <p className="text-eyebrow font-medium tracking-[0.02em] text-secondary uppercase">
            Includes:
          </p>
          <div className="flex flex-col gap-2">
            {tier.includes.map((item) => (
              <p key={item} className="text-body-md">
                {item}
              </p>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-eyebrow font-medium tracking-[0.02em] text-secondary uppercase">
            Exclusive Add-ons:
          </p>
          <div className="flex flex-col gap-2">
            {tier.addOns.map((item) => (
              <p key={item} className="text-body-md">
                {item}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export function Pricing() {
  return (
    <section className="py-40">
      <div className="mx-auto max-w-container-max-width px-container-padding">
        <div className="flex flex-col gap-10">
          {/* Section heading (left-aligned) */}
          <div className="flex flex-col items-start gap-7 text-left">
            <div className="flex flex-col items-start gap-4">
              <div className="flex flex-col items-start gap-3">
                <p className="text-eyebrow font-medium tracking-[0.02em] uppercase">
                  Spa Packages
                </p>
                <h2 className="max-w-[440px] text-h2">
                  <span className="font-display">Relax &amp; </span>
                  <span className="font-serif italic">Rejuvenate</span>
                </h2>
              </div>
            </div>
          </div>

          {/* Pricing cards */}
          <div className="grid grid-cols-1 gap-5 desktop:grid-cols-3">
            {TIERS.map((tier) => (
              <PricingCard key={tier.name} tier={tier} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
