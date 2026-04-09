import { createClient } from 'contentful'
import 'server-only'
import { env } from '@app/env'

export function getClient(preview = false) {
  return createClient({
    space: env.CONTENTFUL_SPACE_ID,
    accessToken: preview ? env.CONTENTFUL_PREVIEW_ACCESS_TOKEN : env.CONTENTFUL_ACCESS_TOKEN,
    host: preview ? 'preview.contentful.com' : 'cdn.contentful.com',
    environment: env.CONTENTFUL_ENV_ID,
  })
}
