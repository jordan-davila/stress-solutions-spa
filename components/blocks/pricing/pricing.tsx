import Link from 'next/link'
import { Button } from '@ui/components'

type PricingTier = {
  name: string
  price: number
  badge: string
  includes: string[]
  addOns: string[]
}

const TIERS: PricingTier[] = [
  {
    name: 'Serenity',
    price: 349,
    badge: 'Popular',
    includes: ['x1 Signature Massage', 'x2 Swedish Massage', 'x1 Therapeutic Deep Tissue'],
    addOns: ['10% off all additional services', 'Free aromatherapy included'],
  },
  {
    name: 'Oasis',
    price: 649,
    badge: 'Popular',
    includes: ['x2 Signature Massage', 'x2 Hot Stone Therapy', 'x3 Mechanical Massage'],
    addOns: ['15% off all additional services', '20% off all retail products'],
  },
  {
    name: 'Radiance',
    price: 749,
    badge: 'Popular',
    includes: ['x3 Signature Massage', 'x3 Hot Stone Therapy', 'x3 Therapeutic Deep Tissue'],
    addOns: ['20% off all additional services', '25% off all retail products'],
  },
]

function PricingCard({ tier }: { tier: PricingTier }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-m border border-brown-15 bg-brown-5">
      {/* Top section */}
      <div className="flex flex-col gap-6 border-b border-brown-15 p-8">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-2">
            <h3 className="font-serif text-h3 italic">{tier.name}</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-body-xl font-medium">${tier.price}</span>
              <span className="text-body-xl font-medium opacity-50">/month</span>
            </div>
          </div>
          <span className="rounded-full border border-brown-15 px-3 py-1 text-eyebrow font-medium tracking-[0.02em] uppercase">
            {tier.badge}
          </span>
        </div>

        <Button asChild variant="brown" className="w-full justify-center">
          <Link href="/membership">Become a Member</Link>
        </Button>
      </div>

      {/* Benefits section */}
      <div className="flex flex-col gap-6 p-8">
        <div className="flex flex-col gap-3">
          <p className="text-eyebrow font-medium tracking-[0.02em] text-brown-50 uppercase">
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
          <p className="text-eyebrow font-medium tracking-[0.02em] text-brown-50 uppercase">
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
                  Memberships
                </p>
                <h2 className="max-w-[440px] text-h2">
                  <span className="font-display">The Opalya </span>
                  <span className="font-serif italic">Wellness Club</span>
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
