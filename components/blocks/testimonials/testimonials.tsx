import Link from 'next/link'
import { Button } from '@ui/components'

const LEFT_REVIEWS = [
  {
    name: 'Nancy G.',
    treatment: 'Swedish Massage',
    quote: 'Betsy is wonderful!',
  },
  {
    name: 'Maria S.',
    treatment: 'Deep Tissue',
    quote:
      "Best massage I've ever had. The therapists really know what they're doing. I always leave feeling amazing.",
  },
  {
    name: 'Jennifer K.',
    treatment: 'Hot Stone Therapy',
    quote:
      'A truly relaxing experience. The hot stone massage was incredible, and the staff made me feel so welcome.',
  },
  {
    name: 'Lisa M.',
    treatment: 'European Facial',
    quote:
      'My skin has never looked better! The facial was so soothing and my skin glows now.',
  },
] as const

const RIGHT_REVIEWS = [
  {
    name: 'Alex K.',
    treatment: 'Couples Massage',
    quote:
      'Great experience overall. The atmosphere is really calming and the massage was very professional.',
  },
  {
    name: 'Robert P.',
    treatment: 'Ashiatsu Massage',
    quote:
      "I've been coming here for years. The Ashiatsu massage is unlike anything else. Highly recommend!",
  },
  {
    name: 'Sandra T.',
    treatment: 'Body Wrap',
    quote:
      'The body wrap treatment was amazing. I felt lighter and more energized afterwards.',
  },
  {
    name: 'Michelle D.',
    treatment: 'Maternity Massage',
    quote:
      'As a mom-to-be, this massage was exactly what I needed. So gentle and relaxing.',
  },
] as const

function ReviewCard({ name, treatment, quote }: { name: string; treatment: string; quote: string }) {
  return (
    <div className="flex flex-col gap-5 rounded-m border border-border bg-muted p-6">
      <div className="flex flex-col gap-1">
        <p className="text-body-lg">{name}</p>
        <p className="text-eyebrow font-medium tracking-[0.02em] text-foreground-muted uppercase">
          {treatment}
        </p>
      </div>
      <p className="max-w-[256px] text-body-sm text-foreground-muted">&ldquo;{quote}&rdquo;</p>
    </div>
  )
}

export function Testimonials() {
  return (
    <section className="overflow-clip border-y border-border bg-muted py-40">
      <div className="mx-auto max-w-container-max-width px-container-padding">
        {/* 2-column grid: sticky heading LEFT, review cards RIGHT */}
        <div className="grid grid-cols-1 gap-5 desktop:grid-cols-2">
          {/* LEFT: sticky heading */}
          <div>
            <div className="sticky top-[148px] flex flex-col items-start gap-7">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-3">
                  <p className="text-eyebrow font-medium tracking-[0.02em] uppercase">
                    Client Reviews
                  </p>
                  <h2 className="text-h2">
                    <span className="font-display">What Our Clients </span>
                    <span className="font-serif italic">
                      Are Saying
                    </span>
                  </h2>
                </div>
              </div>

              <Button asChild variant="yellow">
                <Link href="/testimonials">View All Reviews</Link>
              </Button>
            </div>
          </div>

          {/* RIGHT: 2-column review card grid */}
          <div className="grid grid-cols-1 gap-5 overflow-hidden sm:grid-cols-2">
            {/* Left column of reviews */}
            <div className="flex flex-col gap-5">
              {LEFT_REVIEWS.map((r) => (
                <ReviewCard key={r.name} {...r} />
              ))}
            </div>
            {/* Right column of reviews */}
            <div className="flex flex-col gap-5">
              {RIGHT_REVIEWS.map((r) => (
                <ReviewCard key={r.name} {...r} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
