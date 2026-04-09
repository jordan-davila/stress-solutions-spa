'use server'

import { unstable_cache } from 'next/cache'
import { draftMode } from 'next/headers'
import { env } from '@app/env'
import { getClient } from '../client'
import { type ParsedEntry, parseResponse } from '../parser'

const INCLUDE_DEPTH = 10

/**
 * Fetches the site configuration entry from Contentful.
 * Returns navigation groups, footer config, social links, etc.
 */
export async function getSiteConfiguration<T extends ParsedEntry>(): Promise<T> {
  const { isEnabled: preview } = await draftMode()
  const client = getClient(preview)

  const fetchConfig = unstable_cache(
    async () => {
      const response = await client.getEntries({
        content_type: 'siteConfiguration',
        include: INCLUDE_DEPTH,
        limit: 1,
      })

      const config = parseResponse<T>(response)
      if (!config) throw new Error('Site configuration not found in Contentful')

      return config
    },
    ['site-configuration'],
    { revalidate: env.REVALIDATE, tags: ['site-configuration'] }
  )

  return fetchConfig()
}
