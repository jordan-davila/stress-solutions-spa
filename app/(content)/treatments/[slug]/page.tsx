import { notFound } from 'next/navigation'

import { TreatmentDetail } from '@blocks/treatment-detail'
import type { TreatmentData } from '@blocks/treatment-detail'
import { Ticker } from '@blocks/ticker'
import { Offer } from '@blocks/offer'

const treatments: Record<string, TreatmentData> = {
  'signature-massage': {
    name: 'Signature Massage',
    description: 'A full-body massage to relax and refresh.',
    category: 'Massage',
    price: 99,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c150c91684db907b4ccfb0_Signature%20Massage.jpg',
    overview: '',
  },
  'swedish-massage': {
    name: 'Swedish Massage',
    description: 'A gentle massage to relax your body.',
    category: 'Massage',
    price: 89,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c15088e1073493d3acc740_Swedish%20Massage.jpg',
    overview: '',
  },
  'therapeutic-deep-tissue': {
    name: 'Therapeutic Deep Tissue',
    description: 'A firm massage to ease deep muscle tension.',
    category: 'Massage',
    price: 109,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c15047fdf0b6317386f3e8_Therapeutic%20Deep%20Tissue.jpg',
    overview: '',
  },
  'hot-stone-therapy': {
    name: 'Hot Stone Therapy',
    description: 'Warm stones melt away stress and tension.',
    category: 'Massage',
    price: 129,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c1501228b5dd1a634b1433_Hot%20Stone%20Therapy.jpg',
    overview: '',
  },
  'prenatal-massage': {
    name: 'Prenatal Massage',
    description: 'Gentle relief designed for mothers-to-be.',
    category: 'Massage',
    price: 99,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c14fca6c8460cdb8a80e02_Prenatal%20Massage.jpg',
    overview: '',
  },
  'couples-retreat': {
    name: 'Couples Retreat',
    description: 'A shared massage experience for two.',
    category: 'Massage',
    price: 199,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c14f911e240ac0f386a4e6_Couples%20Retreat.jpg',
    overview: '',
  },
  'detoxifying-body-wrap': {
    name: 'Detoxifying Body Wrap',
    description: 'A cleansing wrap that purifies and refreshes.',
    category: 'Body',
    price: 119,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c14f57424a004b76309cfa_Detoxifying%20Body%20Wrap.jpg',
    overview: '',
  },
  'mechanical-massage': {
    name: 'Mechanical Massage',
    description: 'A massage with advanced technology.',
    category: 'Body',
    price: 89,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c14f1f39c82c39abfdfd6e_Mechanical%20Massage.jpg',
    overview: '',
  },
  'head-foot-therapy': {
    name: 'Head & Foot Therapy',
    description: 'Gentle relief for tired feet and a calm mind.',
    category: 'Body',
    price: 89,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c14ebd7aeef1fd25480fa7_Head%20%26%20Foot%C2%A0Therapy.jpg',
    overview: '',
  },
  'signature-facial': {
    name: 'Signature Facial',
    description: 'A classic facial to cleanse and hydrate.',
    category: 'Facial',
    price: 109,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c14e245c125270306691fa_Signature%20Facial.jpg',
    overview: '',
  },
  'hydrating-facial': {
    name: 'Hydrating Facial',
    description: 'Deep moisture for a healthy, dewy glow.',
    category: 'Facial',
    price: 99,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c14df4c6ec581a3a0c3236_Hydrating%20Facial.jpg',
    overview: '',
  },
  'anti-aging-facial': {
    name: 'Anti-Aging Facial',
    description: 'Turn back time with our premium treatment.',
    category: 'Facial',
    price: 199,
    image:
      'https://cdn.prod.website-files.com/68c14d6eda62e7772e198c29/68c14da2db3618b102362467_Anti-Aging%20Facial.jpg',
    overview: '',
  },
}

// Populate overview text for all treatments
for (const [, treatment] of Object.entries(treatments)) {
  treatment.overview = `The ${treatment.name} is a full-body experience designed to relax, refresh, and restore lasting balance and harmony. Blending soothing techniques with personalized pressure and care, it gently melts away tension while calming both the body and the mind. Perfect for anyone seeking an escape, this treatment promotes circulation, eases stress, and leaves you feeling deeply renewed.`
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
