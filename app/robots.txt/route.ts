import { env } from '@app/env'

export const runtime = 'nodejs'
export const revalidate = 0

export function GET() {
  const siteUrl = env.NEXT_PUBLIC_SITE_URL ?? ''

  const body = env.INDEX_ENABLED
    ? `User-agent: *
Allow: /
Disallow: /404
Disallow: /api/
Disallow: /showcase
Disallow: /audit

Sitemap: ${siteUrl}/sitemap.xml`
    : `User-agent: *
Disallow: /`

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain' },
  })
}
