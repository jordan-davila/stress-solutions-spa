import Link from 'next/link'
import { Button } from '@ui/components'

const LEFT_REVIEWS = [
  {
    name: 'Sarah M.',
    treatment: 'Signature Massage',
    quote: 'I have never felt so relaxed, Opalya is a true and peaceful sanctuary.',
  },
  {
    name: 'Jessica L.',
    treatment: 'Hot Stone Therapy',
    quote: 'The hot stone therapy was pure bliss and a perfect way to unwind.',
  },
  {
    name: 'Lisa H.',
    treatment: 'Mechanical Massage',
    quote: 'My new favorite place!',
  },
  {
    name: 'John C.',
    treatment: 'Swedish Massage',
    quote:
      "The therapist's expertise and their personal touch truly make Opalya a sanctuary so special.",
  },
] as const

const RIGHT_REVIEWS = [
  {
    name: 'Mark T.',
    treatment: 'Therapeutic Deep Tissue',
    quote:
      'My deep tissue massage was exactly what I needed \u2013 I feel completely relieved of all tension.',
  },
  {
    name: 'Emily R.',
    treatment: 'Hydrating Facial',
    quote: 'My skin has never looked better after the hydrating facial treatment.',
  },
  {
    name: 'Michael B.',
    treatment: 'Couples Retreat',
    quote: 'You truly live up to the name, this is a place of complete serenity.',
  },
  {
    name: 'Grace F.',
    treatment: 'Hot Stone Therapy',
    quote: 'Every detail is designed to make you feel calm and cared for.',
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
                    Testimonials
                  </p>
                  <h2 className="text-h2">
                    <span className="font-display">Your Stories </span>
                    <span className="font-serif italic">
                      of Well-being
                    </span>
                  </h2>
                </div>
              </div>

              <Button asChild variant="yellow">
                <Link href="/testimonials">View All</Link>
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
