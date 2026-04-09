import { env } from '@app/env'
import { getPageSlugs } from '@services/contentful/helpers/page'

export const runtime = 'nodejs'
export const revalidate = 0

export async function GET(request: Request) {
  const siteUrl = env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin
  const pages = await getPageSlugs()

  const urls = pages
    .map((page) => {
      const loc = page.slug === '/' ? siteUrl : `${siteUrl}/${page.slug}`
      const lastmod = page.updatedAt.split('T')[0]

      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>daily</changefreq>
  </url>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml' },
  })
}
