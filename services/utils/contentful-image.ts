type ContentfulImageFormat = 'avif' | 'webp'

type ContentfulImageUrlOptions = {
  src: string
  width?: number
  quality: number
  format?: ContentfulImageFormat
}

type ContentfulImageSetOptions = {
  src: string
  width?: number
  avifQuality?: number
  webpQuality?: number
  fallbackQuality?: number
}

const appendParams = (src: string, params: string): string => {
  const separator = src.includes('?') ? '&' : '?'
  return `${src}${separator}${params}`
}

export const buildContentfulImageUrl = ({
  src,
  width,
  quality,
  format,
}: ContentfulImageUrlOptions): string => {
  const widthParam = width ? `w=${width}&` : ''
  const formatParam = format ? `fm=${format}&` : ''
  return appendParams(src, `${formatParam}${widthParam}q=${quality}`)
}

export const buildContentfulImageSet = ({
  src,
  width,
  avifQuality = 60,
  webpQuality = 80,
  fallbackQuality = 75,
}: ContentfulImageSetOptions): string => {
  const avifUrl = buildContentfulImageUrl({ src, width, format: 'avif', quality: avifQuality })
  const webpUrl = buildContentfulImageUrl({ src, width, format: 'webp', quality: webpQuality })
  const fallbackUrl = buildContentfulImageUrl({ src, width, quality: fallbackQuality })

  return `image-set(url("${avifUrl}") type("image/avif") 1x, url("${webpUrl}") type("image/webp") 1x, url("${fallbackUrl}") 1x)`
}
