'use client'

import { cn } from '@utils'
import type { AssetFields } from 'contentful'
import NextImage, { type ImageProps as NextImageProps } from 'next/image'
import type { ParsedAsset } from '@services/contentful/parser'
import type { ContentfulElementImageFields } from '@services/contentful/types/types.contentful'

export type ImageProps = Omit<NextImageProps, 'src' | 'alt' | 'fill'> & {
  /** Contentful elementImage field — extracts desktop, mobile, and alt automatically */
  field?: ContentfulElementImageFields | null
  /** Desktop image asset from Contentful */
  desktop?: ParsedAsset | AssetFields | null
  /** Mobile image asset (optional, falls back to desktop) */
  mobile?: ParsedAsset | AssetFields | null
  /** Alt text override */
  alt?: string
  fill?: boolean
  sizes?: string
  wrapperClassName?: string
  contain?: boolean
}

/** Normalise a URL that may start with `//` to an absolute `https:` URL. */
function resolveUrl(url: string): string {
  return url.startsWith('//') ? `https:${url}` : url
}

/** Extract file data from either a ParsedAsset or raw Contentful AssetFields. */
function getFile(asset: ParsedAsset | AssetFields | null | undefined) {
  if (!asset) return undefined
  // ParsedAsset has `file` at the top level; AssetFields also has `file`
  const file =
    'file' in asset ? ((asset as AssetFields).file ?? (asset as ParsedAsset).file) : undefined
  if (!file?.url) return undefined
  return file
}

export default function Image({
  field,
  desktop,
  mobile,
  alt = '',
  fill = false,
  contain = false,
  sizes = '100vw',
  className = '',
  wrapperClassName = '',
  ...props
}: ImageProps) {
  // When `field` is provided, derive props from the Contentful element
  const resolvedDesktop = desktop ?? field?.image ?? null
  const resolvedMobile = mobile ?? field?.mobileImage ?? null
  const resolvedAlt = alt || field?.alt || ''

  const desktopFile = getFile(resolvedDesktop)
  const mobileFile = getFile(resolvedMobile)

  if (!desktopFile?.url && !mobileFile?.url) return null

  const src = desktopFile?.url ?? mobileFile?.url ?? ''

  return (
    <picture className={cn('overflow-hidden', wrapperClassName)}>
      {mobileFile?.url && (
        <source srcSet={resolveUrl(mobileFile.url)} media="(max-width: 1023px)" />
      )}

      <NextImage
        fill={fill}
        sizes={sizes}
        src={resolveUrl(src)}
        alt={resolvedAlt}
        width={!fill ? desktopFile?.details?.image?.width : undefined}
        height={!fill ? desktopFile?.details?.image?.height : undefined}
        className={cn(contain ? 'object-contain' : 'object-cover', className)}
        {...props}
      />
    </picture>
  )
}
