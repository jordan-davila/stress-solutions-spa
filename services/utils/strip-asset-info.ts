import type { ParsedAsset } from '@services/contentful/parser'

export function stripAssetInfo(asset?: ParsedAsset | null) {
  if (!asset?.file?.url) return undefined

  const { url, details } = asset.file

  return {
    src: url.startsWith('http') ? url : `https:${url}`,
    width: details.image?.width,
    height: details.image?.height,
  }
}
