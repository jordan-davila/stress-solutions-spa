/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Asset, EntryCollection } from 'contentful'

type AssetMap = Record<string, ParsedAsset>
type EntryMap = Record<string, ParsedEntry>

export type ParsedAsset = {
  sysType: 'Asset'
  sysId: string
  title?: string
  description?: string
  file?: {
    url: string
    fileName: string
    contentType: string
    details: {
      size: number
      image?: { width: number; height: number }
    }
  }
}

export type ParsedEntry = {
  sysType: string
  sysId: string
  [key: string]: unknown
}

/**
 * Builds lookup maps from the `includes` block of a Contentful response.
 * This allows O(1) resolution of linked entries and assets.
 */
function buildMaps(response: EntryCollection<any>): { entries: EntryMap; assets: AssetMap } {
  const entries: EntryMap = {}
  const assets: AssetMap = {}

  // Map included entries
  const includedEntries = (response as any).includes?.Entry ?? []
  for (const entry of includedEntries) {
    entries[entry.sys.id] = {
      sysType: entry.sys.contentType?.sys?.id ?? 'unknown',
      sysId: entry.sys.id,
      ...entry.fields,
    }
  }

  // Map included assets
  const includedAssets = (response as any).includes?.Asset ?? []
  for (const asset of includedAssets) {
    assets[asset.sys.id] = parseAsset(asset)
  }

  return { entries, assets }
}

function parseAsset(asset: Asset | any): ParsedAsset {
  const fields = asset.fields ?? asset
  return {
    sysType: 'Asset',
    sysId: asset.sys?.id ?? '',
    title: fields.title,
    description: fields.description,
    file: fields.file
      ? {
          url: fields.file.url?.startsWith('//') ? `https:${fields.file.url}` : fields.file.url,
          fileName: fields.file.fileName,
          contentType: fields.file.contentType,
          details: fields.file.details,
        }
      : undefined,
  }
}

/**
 * Recursively resolves Contentful links within fields.
 * Handles Entry links, Asset links, arrays of links, and nested objects.
 */
function resolveFields(
  fields: Record<string, any>,
  entryMap: EntryMap,
  assetMap: AssetMap,
  visited: Set<string>
): Record<string, unknown> {
  const resolved: Record<string, unknown> = {}

  for (const [key, value] of Object.entries(fields)) {
    resolved[key] = resolveValue(value, entryMap, assetMap, visited)
  }

  return resolved
}

function resolveValue(
  value: unknown,
  entryMap: EntryMap,
  assetMap: AssetMap,
  visited: Set<string>
): unknown {
  if (value === null || value === undefined) return value

  // Handle arrays
  if (Array.isArray(value)) {
    return value
      .map((item) => resolveValue(item, entryMap, assetMap, visited))
      .filter((item) => item !== undefined)
  }

  // Handle objects (potential links or nested content)
  if (typeof value === 'object') {
    const obj = value as Record<string, any>

    // Check if this is a Contentful Link
    if (obj.sys?.type === 'Link') {
      return resolveLink(obj, entryMap, assetMap, visited)
    }

    // Check if this is an already-resolved entry (has sys.contentType)
    if (obj.sys?.contentType?.sys?.id) {
      return resolveEntry(obj, entryMap, assetMap, visited)
    }

    // Check if this is an already-resolved asset
    if (obj.sys?.type === 'Asset') {
      return parseAsset(obj)
    }

    // Rich text documents — resolve embedded entries/assets within
    if (obj.nodeType && obj.content) {
      return resolveRichText(obj, entryMap, assetMap, visited)
    }

    return value
  }

  return value
}

function resolveLink(
  link: Record<string, any>,
  entryMap: EntryMap,
  assetMap: AssetMap,
  visited: Set<string>
): unknown {
  const id = link.sys.id
  const linkType = link.sys.linkType

  if (linkType === 'Asset') {
    return assetMap[id] ?? undefined
  }

  if (linkType === 'Entry') {
    // Guard against circular references
    if (visited.has(id)) {
      const cached = entryMap[id]
      return cached ? { sysType: cached.sysType, sysId: cached.sysId } : undefined
    }

    const entry = entryMap[id]
    if (!entry) return undefined

    visited.add(id)

    const { sysType, sysId, ...fields } = entry
    const resolvedFields = resolveFields(fields as Record<string, any>, entryMap, assetMap, visited)

    visited.delete(id)

    return { sysType, sysId, ...resolvedFields }
  }

  return undefined
}

function resolveEntry(
  entry: Record<string, any>,
  entryMap: EntryMap,
  assetMap: AssetMap,
  visited: Set<string>
): ParsedEntry {
  const id = entry.sys.id
  const sysType = entry.sys.contentType.sys.id

  if (visited.has(id)) {
    return { sysType, sysId: id }
  }

  visited.add(id)

  const resolvedFields = resolveFields(entry.fields ?? {}, entryMap, assetMap, visited)

  visited.delete(id)

  return { sysType, sysId: id, ...resolvedFields }
}

function resolveRichText(
  node: Record<string, any>,
  entryMap: EntryMap,
  assetMap: AssetMap,
  visited: Set<string>
): Record<string, any> {
  const resolved = { ...node }

  if (node.data?.target?.sys) {
    resolved.data = {
      ...node.data,
      target: resolveValue(node.data.target, entryMap, assetMap, visited),
    }
  }

  if (Array.isArray(node.content)) {
    resolved.content = node.content.map((child: any) =>
      resolveRichText(child, entryMap, assetMap, visited)
    )
  }

  return resolved
}

/**
 * Parses a Contentful response into fully resolved content.
 * Resolves all nested references (entries and assets) from the `includes` block,
 * handling circular references gracefully.
 */
export function parseResponse<T extends ParsedEntry>(response: EntryCollection<any>): T | null {
  const item = response.items[0]
  if (!item) return null

  const { entries, assets } = buildMaps(response)
  const visited = new Set<string>()

  const sysType = item.sys.contentType?.sys?.id ?? 'unknown'
  const sysId = item.sys.id

  // Add the top-level entry to the map for circular reference handling
  entries[sysId] = { sysType, sysId, ...item.fields }

  const resolvedFields = resolveFields(item.fields as Record<string, any>, entries, assets, visited)

  return { sysType, sysId, ...resolvedFields } as T
}

/**
 * Parses all items from a Contentful response into fully resolved content.
 */
export function parseResponseItems<T extends ParsedEntry>(response: EntryCollection<any>): T[] {
  const { entries, assets } = buildMaps(response)

  return response.items.map((item) => {
    const visited = new Set<string>()
    const sysType = item.sys.contentType?.sys?.id ?? 'unknown'
    const sysId = item.sys.id

    entries[sysId] = { sysType, sysId, ...item.fields }
    const resolvedFields = resolveFields(
      item.fields as Record<string, any>,
      entries,
      assets,
      visited
    )

    return { sysType, sysId, ...resolvedFields } as T
  })
}
