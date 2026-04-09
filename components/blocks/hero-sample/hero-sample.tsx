import type { BaseSectionProps } from '@components/renderer'
import { Button, Container, Headline, Image, Link } from '@ui/components'
import type { ContentfulSectionBlockFields } from '@services/contentful/types/types.contentful'

type Fields = Pick<
  ContentfulSectionBlockFields,
  | 'sysType'
  | 'sysId'
  | 'systemTitle'
  | 'variant'
  | 'anchorId'
  | 'eyebrow'
  | 'headline'
  | 'subheadline'
  | 'description'
  | 'cta'
  | 'image'
>

export function HeroSample({ fields }: BaseSectionProps<Fields>) {
  const { anchorId, variant, eyebrow, headline, subheadline, description, cta, image } = fields

  return (
    <Container
      id={anchorId}
      data-section-variant={variant}
      className="bg-background pt-32 pb-20 desktop:pt-40 desktop:pb-28"
    >
      {/* Copy block */}
      <div className="mx-auto flex max-w-205 flex-col items-center gap-7 text-center desktop:gap-10">
        {/* Eyebrow */}
        {eyebrow && <p className="text-eyebrow font-medium text-black uppercase">{eyebrow}</p>}

        <Headline level="h1" headline={headline} className="text-h2 text-black" />

        {/* Subheadline + CTA */}
        <div className="flex flex-col items-center gap-7.5">
          {(subheadline || description) && (
            <div className="max-w-70 space-y-1 desktop:max-w-145">
              {subheadline && <p className="text-body-md text-black">{subheadline}</p>}
              {description && <p className="text-body-md text-grey-60">{description}</p>}
            </div>
          )}

          {cta && (
            <Button asChild variant="brown">
              <Link field={cta} />
            </Button>
          )}
        </div>
      </div>

      {/* Hero image */}
      {image && (
        <div className="relative mt-10 aspect-1360/760 overflow-hidden rounded-card desktop:mt-16 desktop:rounded-card-lg">
          <Image
            field={image}
            fill
            fetchPriority="high"
            loading="eager"
            sizes="(min-width: 90rem) 1360px, (min-width: 64rem) calc(100vw - 5rem), calc(100vw - 2.5rem)"
            className="size-full object-cover"
          />
        </div>
      )}
    </Container>
  )
}
