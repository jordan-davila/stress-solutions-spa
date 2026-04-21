import { Star } from '@ui/components'

const milestones = [
  {
    year: '2004',
    title: 'The Beginning',
    description:
      'Founded as a small wellness studio in Watchung, NJ, with a mission to bring relaxation to the community.',
    image:
      'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68c2a43630e505ae0df6d197_christian-lendl-rf7gT-R9zaE-unsplash.avif',
  },
  {
    year: '2010',
    title: 'Growing Services',
    description:
      'Expanded to offer a full range of massages, facials, and body treatments.',
    image:
      'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68c2a436f7c7fe2753725c88_pexels-koolshooters-6628646.avif',
  },
  {
    year: '2015',
    title: 'New Home',
    description:
      'Moved to our current location at 916 Somerset Street, a dedicated two-floor spa space.',
    image:
      'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68c2a43633dec6880e99319b_pexels-karolina-grabowska-6629606.avif',
  },
  {
    year: '2019',
    title: 'Expert Team',
    description:
      'Built a team of certified specialists in therapeutic massage, skincare, and holistic wellness.',
    image:
      'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68c2a436136744aa0a23e486_pexels-koolshooters-6628607.avif',
  },
  {
    year: '2024',
    title: '20 Years Strong',
    description:
      'Celebrating two decades of service with 24,000+ massages and a loyal community of clients.',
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
