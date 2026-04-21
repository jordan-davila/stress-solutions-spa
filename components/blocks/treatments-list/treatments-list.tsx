'use client'

import { useState } from 'react'
import { Star } from '@ui/components'

type Category = 'all' | 'massage' | 'body' | 'facial'

interface Treatment {
  name: string
  slug: string
  description: string
  price: number
  category: Exclude<Category, 'all'>
  popular: boolean
  image: string
}

const treatments: Treatment[] = [
  {
    name: 'Ashiatsu Massage',
    slug: 'ashiatsu-massage',
    description: 'Deep pressure using feet for chronic tension relief.',
    price: 85,
    category: 'massage',
    popular: true,
    image: '/images/treatments/ashiatsu-massage.webp',
  },
  {
    name: 'Swedish Massage',
    slug: 'swedish-massage',
    description: 'Gentle full-body massage to relax and refresh.',
    price: 115,
    category: 'massage',
    popular: true,
    image: '/images/treatments/swedish-massage.jpg',
  },
  {
    name: 'Deep Tissue Massage',
    slug: 'deep-tissue-massage',
    description: 'Firm pressure targeting deep muscle tension.',
    price: 130,
    category: 'massage',
    popular: false,
    image: '/images/treatments/deep-tissue-massage.jpg',
  },
  {
    name: 'Hot Stone Massage',
    slug: 'hot-stone-massage',
    description: 'Warm stones melt away stress and tension.',
    price: 155,
    category: 'massage',
    popular: false,
    image: '/images/treatments/hot-stone-massage.jpg',
  },
  {
    name: 'Maternity Massage',
    slug: 'maternity-massage',
    description: 'Gentle relief designed for mothers-to-be.',
    price: 120,
    category: 'massage',
    popular: false,
    image: '/images/treatments/maternity-massage.webp',
  },
  {
    name: 'Cupping Massage',
    slug: 'cupping-massage',
    description: 'Suction therapy to improve circulation and relieve pain.',
    price: 40,
    category: 'massage',
    popular: false,
    image: '/images/treatments/cupping-massage.webp',
  },
  {
    name: 'Detox Seaweed Body Wrap',
    slug: 'detox-seaweed-wrap',
    description: 'A cleansing wrap that purifies and detoxifies.',
    price: 95,
    category: 'body',
    popular: true,
    image: '/images/treatments/detox-seaweed-wrap.jpg',
  },
  {
    name: 'Scrub and Wrap Combo',
    slug: 'scrub-wrap-combo',
    description: 'Exfoliation plus detox wrap for total renewal.',
    price: 155,
    category: 'body',
    popular: false,
    image: '/images/treatments/scrub-wrap-combo.jpg',
  },
  {
    name: 'Seasonal Body Scrub',
    slug: 'seasonal-body-scrub',
    description: 'Refresh your skin with a seasonal exfoliation.',
    price: 95,
    category: 'body',
    popular: false,
    image: '/images/treatments/seasonal-body-scrub.jpg',
  },
  {
    name: 'European Facial',
    slug: 'european-facial',
    description: 'Classic facial to cleanse, hydrate, and protect.',
    price: 100,
    category: 'facial',
    popular: true,
    image: '/images/treatments/european-facial.jpg',
  },
  {
    name: 'Collagen Facial',
    slug: 'collagen-facial',
    description: 'Anti-aging treatment to firm and rejuvenate skin.',
    price: 150,
    category: 'facial',
    popular: false,
    image: '/images/treatments/collagen-facial.jpg',
  },
  {
    name: 'Chocolate Cherry Facial',
    slug: 'chocolate-cherry-facial',
    description: 'Antioxidant-rich facial for a radiant glow.',
    price: 99,
    category: 'facial',
    popular: false,
    image: '/images/treatments/chocolate-cherry-facial.jpg',
  },
]

const categories: { label: string; value: Category }[] = [
  { label: 'All', value: 'all' },
  { label: 'Massages', value: 'massage' },
  { label: 'Body Treatments', value: 'body' },
  { label: 'Facials', value: 'facial' },
]

function getCategoryCount(category: Category): string {
  if (category === 'all') return String(treatments.length).padStart(2, '0')
  return String(treatments.filter((t) => t.category === category).length).padStart(2, '0')
}

export function TreatmentsList() {
  const [activeCategory, setActiveCategory] = useState<Category>('all')

  const filteredTreatments =
    activeCategory === 'all'
      ? treatments
      : treatments.filter((t) => t.category === activeCategory)

  return (
    <section className="pt-16 pb-40">
      <div className="mx-auto max-w-container-max-width px-container-padding">
        <div className="flex flex-col gap-10">
          {/* Filter tabs */}
          <div className="flex items-start gap-8 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`flex cursor-pointer items-end gap-1 transition-colors ${
                  activeCategory === cat.value ? 'text-primary' : 'text-foreground-muted hover:text-primary'
                }`}
              >
                <span className="font-serif italic text-display-lg">
                  {cat.label}
                </span>
                <span className="mb-2 text-body-sm font-medium uppercase">
                  ({getCategoryCount(cat.value)})
                </span>
              </button>
            ))}
          </div>

          {/* Treatment grid */}
          <div className="grid grid-cols-1 gap-5 desktop:grid-cols-2">
            {filteredTreatments.map((treatment) => (
              <a
                key={treatment.name}
                href={`/treatments/${treatment.slug}`}
                className="relative flex aspect-[4/3] flex-col overflow-hidden rounded-xl border border-border p-7 text-background"
              >
                <img
                  src={treatment.image}
                  alt={treatment.name}
                  className="absolute inset-0 z-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 z-[1] bg-gradient-to-b from-transparent to-black/70" />

                {/* Badge */}
                {treatment.popular && (
                  <div className="relative z-[2] flex w-fit items-center gap-1.5 rounded-max bg-background px-2.5 py-1.5 text-primary">
                    <Star className="h-2.5 w-2.5 shrink-0" />
                    <span className="text-eyebrow font-medium uppercase">Popular</span>
                  </div>
                )}

                {/* Content at bottom */}
                <div className="relative z-[2] mt-auto flex w-full items-end gap-6">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-h3">
                      {treatment.name}
                    </h3>
                    <p className="text-body-sm">{treatment.description}</p>
                  </div>
                  <div className="whitespace-nowrap rounded-max border border-accent px-4 py-2.5 text-center">
                    <span className="font-display text-body-xl">
                      ${treatment.price}/hour
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
