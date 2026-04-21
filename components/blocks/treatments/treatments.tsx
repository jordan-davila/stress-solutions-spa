import Link from 'next/link'
import { Button, Star } from '@ui/components'

/**
 * Grid placements extracted from the Webflow source CSS (#w-node-* rules).
 * The grid is 15 columns. Each image has a specific grid-area and optional
 * padding-top offset from the .second-image / .with-gap classes.
 */
const TREATMENTS = [
  {
    name: 'Signature Massage',
    image:
      'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68bfffe0fd46caff1fc08168_Signature%20Massage.avif',
    gridArea: '1 / 2 / 2 / 5',
    alignSelf: 'center' as const,
    pt: '',
  },
  {
    name: 'Swedish Massage',
    image:
      'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68bfffe0452a1f51f35033e8_Swedish%20Massage.avif',
    gridArea: '1 / 11 / 2 / 15',
    pt: 'pt-16', // .second-image: padding-top 64px
  },
  {
    name: 'Therapeutic Deep Tissue',
    image:
      'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68bfffe0468fb3ae7ff63b7d_Therapeutic%20Deep%20Tissue.avif',
    gridArea: '2 / 1 / 3 / 5',
    pt: '', // .with-gap.third-image: padding-top overridden to 0
  },
  {
    name: 'Hot Stone Therapy',
    image:
      'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68c00072fdf064d0a7e9a3a8_Hot%20Stone%20Therapy.avif',
    gridArea: '2 / 13 / 3 / 16',
    pt: 'pt-40', // .with-gap: padding-top 160px
  },
  {
    name: 'Head & Foot Therapy',
    image:
      'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68c000728832ac6a138df937_Head%20%26%20Foot%C2%A0Therapy.avif',
    gridArea: '3 / 2 / 4 / 6',
    pt: '', // .with-gap.fifth-image: padding-top overridden to 0
  },
  {
    name: 'Couples Retreat',
    image:
      'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68c0009928ee4d5cb5740734_Couples%20Retreat.avif',
    gridArea: '3 / 11 / 4 / 15',
    pt: '',
  },
  {
    name: 'Detoxifying Body Wrap',
    image:
      'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68c00099f04f1103f8e6f3ce_Detoxifying%20Body%20Wrap.avif',
    gridArea: '4 / 1 / 5 / 5',
    pt: '', // .with-gap.seventh-image: padding-top overridden to 0
  },
  {
    name: 'Exfoliating Body Glow',
    image:
      'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68c00099fac55a7ca60eb110_Exfoliating%20Body%20Glow.avif',
    gridArea: '4 / 11 / 5 / 16',
    pt: '',
  },
] as const

type TreatmentsProps = {
  bg?: 'brown-5' | 'yellow'
}

export function Treatments({ bg = 'brown-5' }: TreatmentsProps) {
  return (
    <section className={`border-b border-border ${bg === 'yellow' ? 'bg-accent' : 'bg-muted'}`}>
      <div className="mx-auto max-w-container-max-width px-container-padding">
        <div className="relative flex flex-col">
          {/* Sticky centered heading — overlays the image grid */}
          <div className="pointer-events-none absolute inset-0 z-10">
            <div className="sticky top-0 flex h-dvh flex-col items-center justify-center p-16">
              <div className="pointer-events-auto flex flex-col items-center gap-7 text-center">
                <Star className="h-6 w-6 text-primary" />

                <h2 className="max-w-[440px] text-h2">
                  <span className="font-display">Treatments For </span>
                  <span className="font-serif italic">Every Body</span>
                </h2>

                <p className="max-w-[448px] text-body-lg text-foreground-muted">
                  Explore therapies to guide you to serenity.
                </p>

                <Button asChild variant="yellow">
                  <Link href="/treatments">View All</Link>
                </Button>
              </div>
            </div>
          </div>

          {/* 15-column image grid with exact Webflow grid-area placements */}
          <div
            className="grid gap-5 py-40"
            style={{
              gridTemplateColumns: 'repeat(15, minmax(1px, 1fr))',
            }}
          >
            {TREATMENTS.map((t) => (
              <div
                key={t.name}
                className={`flex flex-col ${t.pt}`}
                style={{
                  gridArea: t.gridArea,
                  alignSelf: 'alignSelf' in t ? t.alignSelf : undefined,
                }}
              >
                <div className="relative overflow-hidden rounded-max border border-border">
                  <div className="pointer-events-none absolute inset-0 z-10 bg-overlay" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={t.image}
                    alt={t.name}
                    loading="lazy"
                    className="aspect-[2/3] w-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
