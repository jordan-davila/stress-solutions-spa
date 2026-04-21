import Link from 'next/link'
import { Button } from '@ui/components'

const heroImages = [
  {
    src: 'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68bfe960344d28541753ea49_pexels-karolina-grabowska-6629558.avif',
    alt: 'Spa treatment with warm stones on back',
  },
  {
    src: 'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68bfe96000bab76cb94eccf2_pexels-karolina-grabowska-6629524.avif',
    alt: 'Relaxing facial treatment at the spa',
  },
  {
    src: 'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68bfe960a7d52e94885f5482_pexels-karolina-grabowska-6629532.avif',
    alt: 'Gentle massage therapy session',
  },
  {
    src: 'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68bfe960ff2333d93389a264_pexels-karolina-grabowska-6629565.avif',
    alt: 'Calming body treatment with essential oils',
  },
  {
    src: 'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68bfe960796c9656c8e85251_pexels-karolina-grabowska-6629552.avif',
    alt: 'Serene spa environment with natural light',
  },
]

function TickerLine() {
  return (
    <div className="flex shrink-0 flex-row items-center gap-4">
      {heroImages.map((image, index) => (
        <img
          key={index}
          src={image.src}
          alt={image.alt}
          className="h-auto w-[240px] shrink-0 rounded-max border border-border object-cover"
          style={{ aspectRatio: '2/3' }}
        />
      ))}
    </div>
  )
}

export function HeroHome() {
  return (
    <section className="relative overflow-hidden bg-accent pt-40 pb-16">
      <div className="flex flex-col gap-20">
        {/* Copy block */}
        <div className="mx-auto max-w-container-max-width px-container-padding">
          <div className="flex flex-col items-center gap-5 text-center">
            <h1 className="max-w-[640px] text-h1 text-primary">
              <span className="font-display">Healing Body,</span>{' '}
              <span className="font-serif italic">Mind And Spirit</span>
            </h1>

            <p className="max-w-96 text-body-xl text-primary">
              Relax with a rejuvenating massage, release stress and renew your energy today!
            </p>

            <Button asChild variant="brown">
              <Link href="/">Book Now</Link>
            </Button>
          </div>
        </div>

        {/* Marquee images ticker */}
        <div className="h-[360px] w-full overflow-hidden">
          <div className="marquee-track flex flex-row gap-4">
            <TickerLine />
            <TickerLine />
          </div>
        </div>
      </div>
    </section>
  )
}
