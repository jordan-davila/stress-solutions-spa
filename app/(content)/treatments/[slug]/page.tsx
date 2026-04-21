import { notFound } from 'next/navigation'

import { TreatmentDetail } from '@blocks/treatment-detail'
import type { TreatmentData } from '@blocks/treatment-detail'
import { Ticker } from '@blocks/ticker'
import { Offer } from '@blocks/offer'

const treatments: Record<string, TreatmentData> = {
  'ashiatsu-massage': {
    name: 'Ashiatsu Massage',
    description: 'Deep pressure using feet for chronic tension relief.',
    category: 'Massage',
    price: 85,
    image: '/images/treatments/ashiatsu-massage.webp',
    overview: '',
  },
  'swedish-massage': {
    name: 'Swedish Massage',
    description: 'Gentle full-body massage to relax and refresh.',
    category: 'Massage',
    price: 115,
    image: '/images/treatments/swedish-massage.jpg',
    overview: '',
  },
  'deep-tissue-massage': {
    name: 'Deep Tissue Massage',
    description: 'Firm pressure targeting deep muscle tension.',
    category: 'Massage',
    price: 130,
    image: '/images/treatments/deep-tissue-massage.jpg',
    overview: '',
  },
  'hot-stone-massage': {
    name: 'Hot Stone Massage',
    description: 'Warm stones melt away stress and tension.',
    category: 'Massage',
    price: 155,
    image: '/images/treatments/hot-stone-massage.jpg',
    overview: '',
  },
  'maternity-massage': {
    name: 'Maternity Massage',
    description: 'Gentle relief designed for mothers-to-be.',
    category: 'Massage',
    price: 120,
    image: '/images/treatments/maternity-massage.webp',
    overview: '',
  },
  'cupping-massage': {
    name: 'Cupping Massage',
    description: 'Suction therapy to improve circulation and relieve pain.',
    category: 'Massage',
    price: 40,
    image: '/images/treatments/cupping-massage.webp',
    overview: '',
  },
  'detox-seaweed-wrap': {
    name: 'Detox Seaweed Body Wrap',
    description: 'A cleansing wrap that purifies and detoxifies.',
    category: 'Body',
    price: 95,
    image: '/images/treatments/detox-seaweed-wrap.jpg',
    overview: '',
  },
  'scrub-wrap-combo': {
    name: 'Scrub and Wrap Combo',
    description: 'Exfoliation plus detox wrap for total renewal.',
    category: 'Body',
    price: 155,
    image: '/images/treatments/scrub-wrap-combo.jpg',
    overview: '',
  },
  'seasonal-body-scrub': {
    name: 'Seasonal Body Scrub',
    description: 'Refresh your skin with a seasonal exfoliation.',
    category: 'Body',
    price: 95,
    image: '/images/treatments/seasonal-body-scrub.jpg',
    overview: '',
  },
  'european-facial': {
    name: 'European Facial',
    description: 'Classic facial to cleanse, hydrate, and protect.',
    category: 'Facial',
    price: 100,
    image: '/images/treatments/european-facial.jpg',
    overview: '',
  },
  'collagen-facial': {
    name: 'Collagen Facial',
    description: 'Anti-aging treatment to firm and rejuvenate skin.',
    category: 'Facial',
    price: 150,
    image: '/images/treatments/collagen-facial.jpg',
    overview: '',
  },
  'chocolate-cherry-facial': {
    name: 'Chocolate Cherry Facial',
    description: 'Antioxidant-rich facial for a radiant glow.',
    category: 'Facial',
    price: 99,
    image: '/images/treatments/chocolate-cherry-facial.jpg',
    overview: '',
  },
}

// Populate overview text for all treatments
for (const [, treatment] of Object.entries(treatments)) {
  treatment.overview = `Experience the ${treatment.name} at Stress Solutions Spa. Our expert therapists use specialized techniques to help you relax, relieve tension, and restore balance. Each session is tailored to your individual needs for the ultimate wellness experience.`
}

export function generateStaticParams() {
  return Object.keys(treatments).map((slug) => ({ slug }))
}

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const treatment = treatments[slug]
  if (!treatment) notFound()

  return (
    <main>
      <TreatmentDetail treatment={treatment} />
      <Ticker />
      <Offer />
      <Ticker />
    </main>
  )
}
