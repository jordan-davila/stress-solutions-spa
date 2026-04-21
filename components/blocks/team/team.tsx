import { Star } from '@ui/components'

const members = [
  {
    name: 'Betsy Pastor',
    position: 'Founder & CEO',
    image: '/images/team/betsy-pastor.webp',
  },
  {
    name: 'Monica Lopez',
    position: 'Spa Specialist',
    image: '/images/team/monica-lopez.webp',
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
              Expert{' '}
            </span>
            <span className="font-serif italic">
              Beauticians
            </span>
          </h2>
        </div>

        {/* Team grid */}
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-5 desktop:grid-cols-2">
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
