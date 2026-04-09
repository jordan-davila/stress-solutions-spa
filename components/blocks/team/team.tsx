import { Star } from '@ui/components'

const members = [
  {
    name: 'Sophia',
    position: 'Lead Therapist',
    image:
      'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68c2aadebb5e77673b6b36ff_Sophia.avif',
  },
  {
    name: 'Daniel',
    position: 'Esthetician',
    image:
      'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68c2aade2237ff93ed0bb592_Daniel.avif',
  },
  {
    name: 'Chloe',
    position: 'Aromatherapy Specialist',
    image:
      'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68c2aaded1c70c9f0ab560b9_Maya.avif',
  },
  {
    name: 'Ethan',
    position: 'Deep Tissue Therapist',
    image:
      'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68c2aade793acf93a06b8e57_Ethan.avif',
  },
  {
    name: 'Isabella',
    position: 'Skincare Expert',
    image:
      'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68c2aade3b1d66a910716c27_Isabella.avif',
  },
  {
    name: 'Olivia',
    position: 'Guest Coordinator',
    image:
      'https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68c2aadec369983ba019c0be_Olivia.avif',
  },
]

export function Team() {
  return (
    <section className="bg-background py-40">
      <div className="mx-auto max-w-container-max-width px-container-padding">
        {/* Section heading */}
        <div className="mb-16 flex flex-col items-center gap-3 text-center">
          <Star className="h-3.5 w-3.5 shrink-0" />
          <p className="text-eyebrow font-medium uppercase tracking-wider text-foreground-muted">
            Our Team
          </p>
          <h2 className="text-h2 text-primary">
            <span className="font-display">
              The People{' '}
            </span>
            <span className="font-serif italic">
              Behind Opalya
            </span>
          </h2>
        </div>

        {/* Team grid */}
        <div className="grid grid-cols-1 gap-5 desktop:grid-cols-3">
          {members.map((member, index) => (
            <div
              key={index}
              className="flex flex-col overflow-hidden rounded-xl border border-border bg-muted"
            >
              <img
                src={member.image}
                alt={member.name}
                className="aspect-square w-full border-b border-border object-cover"
              />
              <div className="flex flex-col gap-1.5 px-8 py-6 pb-8 text-center">
                <h3 className="font-display text-h3 text-primary">
                  {member.name}
                </h3>
                <div className="text-body-sm font-medium uppercase text-foreground-muted">
                  {member.position}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
