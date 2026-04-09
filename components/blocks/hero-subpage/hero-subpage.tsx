import Link from 'next/link'
import { Button, Star } from '@ui/components'

type HeroSubpageProps = {
  title?: React.ReactNode
  description?: string
  ctaLabel?: string
  ctaHref?: string
  bg?: 'yellow' | 'white'
}

export function HeroSubpage({
  title,
  description = 'Personalized therapies designed around your needs.',
  ctaLabel = 'Explore Pricing',
  ctaHref = '/',
  bg = 'yellow',
}: HeroSubpageProps) {
  return (
    <section className={`pt-40 pb-24 ${bg === 'yellow' ? 'bg-accent' : 'bg-background'}`}>
      <div className="mx-auto max-w-container-max-width px-container-padding">
        <div className="flex flex-col items-center gap-3 text-center">
          <Star className="h-3.5 w-3.5 shrink-0" />

          <h1 className="max-w-[560px] text-h1 text-primary">
            {title ?? (
              <>
                <span className="font-display">Tailored Care </span>
                <span className="font-serif italic">for Every Body</span>
              </>
            )}
          </h1>

          <p className="max-w-[448px] text-body-lg text-foreground-muted">{description}</p>

          <div className="mt-4">
            <Button asChild variant="brown">
              <Link href={ctaHref}>{ctaLabel}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
