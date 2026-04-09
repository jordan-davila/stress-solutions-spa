import { Star } from '@ui/components'

const milestones = [
  {
    year: '2015',
    title: 'The Start',
    description:
      'Opened as a peaceful retreat, offering a space to relax and restore balance.',
    image:
      'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68c2a43630e505ae0df6d197_christian-lendl-rf7gT-R9zaE-unsplash.avif',
  },
  {
    year: '2017',
    title: 'First Signatures',
    description:
      'Introduced signature massages and facials, loved by guests from the start.',
    image:
      'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68c2a436f7c7fe2753725c88_pexels-koolshooters-6628646.avif',
  },
  {
    year: '2019',
    title: 'Full Wellness',
    description:
      'Expanded into a complete spa, adding body wraps, therapies, and holistic care.',
    image:
      'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68c2a43633dec6880e99319b_pexels-karolina-grabowska-6629606.avif',
  },
  {
    year: '2022',
    title: 'Member Benefits',
    description:
      'Launched memberships and seasonal packages to reward loyal guests.',
    image:
      'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68c2a436136744aa0a23e486_pexels-koolshooters-6628607.avif',
  },
  {
    year: '2024',
    title: 'Trusted Care',
    description:
      'Now trusted by thousands each year for personalized care and wellness.',
    image:
      'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68c2a436fa4ddb2e4c7cd0af_pexels-karolina-grabowska-6629563.avif',
  },
]

export function Timeline() {
  return (
    <section className="py-40">
      <div className="mx-auto max-w-container-max-width px-container-padding">
        <div className="flex flex-col gap-24">
          {milestones.map((m, i) => (
            <div
              key={i}
              className="grid grid-cols-1 items-start gap-5 desktop:grid-cols-12"
            >
              {/* Star + Year (cols 1-3) */}
              <div className="flex items-center gap-4 desktop:col-span-3">
                <div className="shrink-0 text-primary">
                  <Star className="h-8 w-8 shrink-0" />
                </div>
                <span className="font-serif text-display-lg italic text-primary">
                  {m.year}
                </span>
              </div>

              {/* Title + Description (cols 4-8) */}
              <div className="flex flex-col gap-3 desktop:col-span-4 desktop:pt-1">
                <h2 className="font-serif text-h3 italic text-primary">
                  {m.title}
                </h2>
                <p className="max-w-[320px] text-body-lg text-foreground-muted">{m.description}</p>
              </div>

              {/* Image (cols 9-12) */}
              <div className="desktop:col-span-5">
                <div className="overflow-hidden rounded-m border border-border">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={m.image}
                    alt={m.title}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
