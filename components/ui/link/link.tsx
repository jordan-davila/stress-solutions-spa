import NextLink, { type LinkProps as NextLinkProps } from 'next/link'
import { type PropsWithChildren } from 'react'
import type { ContentfulElementLinkFields } from '@services/contentful/types/types.contentful'

type ExtraLinkProps = {
  /** Contentful elementLink field — auto-resolves href, label, and target */
  field?: ContentfulElementLinkFields | null
  /** Direct href string */
  href?: string
  /** Accessibility label */
  ariaLabel?: string
  /** Open in new window */
  openInNewWindow?: boolean
  className?: string
  style?: React.CSSProperties
  tabIndex?: number
  title?: string
  id?: string
}

export type LinkComponentProps = PropsWithChildren<Omit<NextLinkProps, 'href'> & ExtraLinkProps>

function isExternalUrl(url: string): boolean {
  return /^https?:\/\//.test(url) || url.startsWith('//')
}

/** Resolve an href from a Contentful link field: prefer externalUrl, fall back to page slug. */
function resolveFieldHref(field: ContentfulElementLinkFields): string | undefined {
  if (field.externalUrl) return field.externalUrl
  if (field.page?.slug) {
    return field.page.slug === '/' ? '/' : `/${field.page.slug}`
  }
  return undefined
}

/**
 * Unified link wrapper for internal and external URLs.
 * Wraps Next.js Link with external URL detection and
 * automatic target/rel handling.
 *
 * Accepts an optional `field` prop with raw Contentful `ContentfulElementLinkFields`
 * to auto-resolve href, label, and new-window behaviour.
 */
export default function Link({
  field,
  href,
  ariaLabel,
  openInNewWindow,
  className,
  style,
  children,
  tabIndex,
  title,
  id,
  ...nextProps
}: LinkComponentProps) {
  // Resolve props from field when provided; explicit props take precedence
  const resolvedHref = href ?? (field ? resolveFieldHref(field) : undefined)
  const resolvedOpenInNewWindow = openInNewWindow ?? field?.openInNewTab
  const resolvedChildren = children ?? field?.label

  if (!resolvedHref) {
    if (!resolvedChildren) return null

    return (
      <span className={className} style={style} title={title}>
        {resolvedChildren}
      </span>
    )
  }

  const external = isExternalUrl(resolvedHref)
  const newWindow = resolvedOpenInNewWindow ?? external

  const target = newWindow ? '_blank' : undefined
  const rel = newWindow ? 'noopener noreferrer' : undefined

  return (
    <NextLink
      aria-label={ariaLabel}
      href={resolvedHref}
      className={className}
      id={id}
      style={style}
      tabIndex={tabIndex}
      title={title}
      target={target}
      rel={rel}
      {...nextProps}
    >
      {resolvedChildren ?? resolvedHref}
    </NextLink>
  )
}
