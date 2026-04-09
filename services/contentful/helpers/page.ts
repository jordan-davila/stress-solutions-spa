'use server'

import { unstable_cache } from 'next/cache'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { env } from '@app/env'
import { getClient } from '../client'
import { type ParsedEntry, parseResponse, parseResponseItems } from '../parser'

const INCLUDE_DEPTH = 10

/**
 * Fetches a page by slug with full deep reference resolution.
 * All sections/blocks and their nested references are resolved in a single API call.
 */
export async function getPageBySlug<T extends ParsedEntry>(slug: string): Promise<T> {
  const { isEnabled: preview } = await draftMode()
  const client = getClient(preview)

  const fetchPage = unstable_cache(
    async () => {
      const response = await client.getEntries({
        content_type: 'page',
        'fields.slug': slug,
        include: INCLUDE_DEPTH,
        limit: 1,
      })

      const page = parseResponse<T>(response)
      if (!page) notFound()

      return page
    },
    [`page-${slug}`],
    { revalidate: env.REVALIDATE, tags: [`page-${slug}`] }
  )

  return fetchPage()
}

/**
 * Fetches all page slugs for static generation.
 */
export async function getPageSlugs(): Promise<Array<{ slug: string; updatedAt: string }>> {
  const client = getClient()

  const response = await client.getEntries({
    content_type: 'page',
    select: ['fields.slug', 'sys.updatedAt'],
    include: 0,
    limit: 500,
  })

  return response.items.map((item) => ({
    slug: (item.fields as Record<string, unknown>).slug as string,
    updatedAt: item.sys.updatedAt,
  }))
}

/**
 * Fetches all pages with minimal fields (no deep resolution).
 */
export async function getPages<T extends ParsedEntry>(): Promise<T[]> {
  const client = getClient()

  const response = await client.getEntries({
    content_type: 'page',
    include: 0,
    limit: 500,
  })

  return parseResponseItems<T>(response)
}
