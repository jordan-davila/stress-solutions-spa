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
    name: 'Signature Massage',
    slug: 'signature-massage',
    description: 'A full-body massage to relax and refresh.',
    price: 99,
    category: 'massage',
    popular: true,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c150c91684db907b4ccfb0_Signature%20Massage.jpg',
  },
  {
    name: 'Swedish Massage',
    slug: 'swedish-massage',
    description: 'A gentle massage to relax your body.',
    price: 89,
    category: 'massage',
    popular: true,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c15088e1073493d3acc740_Swedish%20Massage.jpg',
  },
  {
    name: 'Therapeutic Deep Tissue',
    slug: 'therapeutic-deep-tissue',
    description: 'A firm massage to ease deep muscle tension.',
    price: 109,
    category: 'massage',
    popular: false,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c15047fdf0b6317386f3e8_Therapeutic%20Deep%20Tissue.jpg',
  },
  {
    name: 'Hot Stone Therapy',
    slug: 'hot-stone-therapy',
    description: 'Warm stones melt away stress and tension.',
    price: 129,
    category: 'massage',
    popular: false,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c1501228b5dd1a634b1433_Hot%20Stone%20Therapy.jpg',
  },
  {
    name: 'Prenatal Massage',
    slug: 'prenatal-massage',
    description: 'Gentle relief designed for mothers-to-be.',
    price: 99,
    category: 'massage',
    popular: false,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c14fca6c8460cdb8a80e02_Prenatal%20Massage.jpg',
  },
  {
    name: 'Couples Retreat',
    slug: 'couples-retreat',
    description: 'A shared massage experience for two.',
    price: 199,
    category: 'massage',
    popular: false,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c14f911e240ac0f386a4e6_Couples%20Retreat.jpg',
  },
  {
    name: 'Detoxifying Body Wrap',
    slug: 'detoxifying-body-wrap',
    description: 'A cleansing wrap that purifies and refreshes.',
    price: 119,
    category: 'body',
    popular: true,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c14f57424a004b76309cfa_Detoxifying%20Body%20Wrap.jpg',
  },
  {
    name: 'Mechanical Massage',
    slug: 'mechanical-massage',
    description: 'A massage with advanced technology.',
    price: 89,
    category: 'body',
    popular: false,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c14f1f39c82c39abfdfd6e_Mechanical%20Massage.jpg',
  },
  {
    name: 'Head & Foot Therapy',
    slug: 'head-foot-therapy',
    description: 'Gentle relief for tired feet and a calm mind.',
    price: 89,
    category: 'body',
    popular: false,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c14ebd7aeef1fd25480fa7_Head%20%26%20Foot%C2%A0Therapy.jpg',
  },
  {
    name: 'Signature Facial',
    slug: 'signature-facial',
    description: 'A classic facial to cleanse and hydrate.',
    price: 109,
    category: 'facial',
    popular: true,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c14e245c125270306691fa_Signature%20Facial.jpg',
  },
  {
    name: 'Hydrating Facial',
    slug: 'hydrating-facial',
    description: 'Deep moisture for a healthy, dewy glow.',
    price: 99,
    category: 'facial',
    popular: false,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c14df4c6ec581a3a0c3236_Hydrating%20Facial.jpg',
  },
  {
    name: 'Anti-Aging Facial',
    slug: 'anti-aging-facial',
    description: 'Turn back time with our premium treatment.',
    price: 199,
    category: 'facial',
    popular: false,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c14da2db3618b102362467_Anti-Aging%20Facial.jpg',
  },
]

const categories: { label: string; value: Category }[] = [
  { label: 'All', value: 'all' },
  { label: 'Massage', value: 'massage' },
  { label: 'Body', value: 'body' },
  { label: 'Facial', value: 'facial' },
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
