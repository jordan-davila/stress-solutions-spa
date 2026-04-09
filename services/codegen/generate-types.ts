/* eslint-disable -- code generation */
import type { ContentFields, ContentTypeFieldValidation } from 'contentful-management'
import { createClient } from 'contentful-management'
import dotenv from 'dotenv'
import fs from 'node:fs'
import path from 'node:path'

dotenv.config({ path: `.env.local` })

const OUTPUT_DIR = './services/contentful/types'
const OUTPUT_FILE = 'types.contentful.ts'

const FIELD_MAPPER: Record<string, string> = {
  Symbol: 'EntryFieldTypes.Symbol',
  Text: 'EntryFieldTypes.Text',
  Boolean: 'EntryFieldTypes.Boolean',
  Integer: 'EntryFieldTypes.Integer',
  Number: 'EntryFieldTypes.Number',
  Date: 'EntryFieldTypes.Date',
  Location: 'EntryFieldTypes.Location',
  RichText: 'EntryFieldTypes.RichText',
  Object: 'EntryFieldTypes.Object',
}

const RAW_FALLBACK = 'EntryFieldTypes.Object'
const PARSED_FALLBACK = 'unknown'

const capitalize = (value: string) =>
  value ? (value[0] ?? '').toUpperCase() + value.slice(1) : value
const toLiteral = (value: string) => JSON.stringify(value)
const hasArrayIn = (v: unknown): v is { in: unknown[] } =>
  Boolean(v && typeof v === 'object' && Array.isArray((v as any).in))
const hasLinkContentType = (v: unknown): v is { linkContentType: string[] } =>
  Boolean(v && typeof v === 'object' && Array.isArray((v as any).linkContentType))

const getTypePrefix = (id: string) => capitalize(id)
const getContentTypeName = () => 'CONTENT_TYPE'
const getInterfaceName = (id: string) => `Contentful${getTypePrefix(id)}EntryFields`
const getSkeletonName = (id: string) => `Contentful${getTypePrefix(id)}EntrySkeleton`
const getEntryName = (id: string) => `Contentful${getTypePrefix(id)}Entry`
const getFieldsName = (id: string) => `Contentful${getTypePrefix(id)}Fields`

const extractLinkContentTypes = (validations?: ContentTypeFieldValidation[]): string[] =>
  validations?.find((v) => hasLinkContentType(v))?.linkContentType?.filter(Boolean) ?? []

const extractInValues = (validations?: ContentTypeFieldValidation[]): string[] => {
  const values = validations?.find((v) => hasArrayIn(v))?.in ?? []
  return values.filter((x): x is string => typeof x === 'string')
}

/**
 * Raw field-type generation
 */
const resolveLinkField = (field: ContentFields) => {
  const { linkType, validations } = field

  const handlers: Record<string, () => string> = {
    Asset: () => 'EntryFieldTypes.AssetLink',
    Entry: () => {
      const linked = extractLinkContentTypes(validations)
      const union = linked.map(getSkeletonName).join('> | EntryFieldTypes.EntryLink<')
      return linked.length
        ? `EntryFieldTypes.EntryLink<${union}>`
        : 'EntryFieldTypes.EntryLink<any>'
    },
  }

  return linkType ? handlers[linkType]?.() : undefined
}

const FIELD_TYPE_HANDLERS: Record<string, (field: ContentFields) => string | undefined> = {
  Symbol: (field) => {
    const literals = extractInValues(field.validations)
    const union = literals.map(toLiteral).join(' | ')
    return literals.length ? `EntryFieldTypes.Symbol<${union}>` : 'EntryFieldTypes.Symbol'
  },

  Array: (field) => {
    const items = field.items
    if (!items) return undefined

    const arrayHandlers: Record<string, () => string | undefined> = {
      Symbol: () => {
        const literals = extractInValues(items.validations)
        const union = literals.map(toLiteral).join(' | ')
        return literals.length
          ? `EntryFieldTypes.Array<EntryFieldTypes.Symbol<${union}>>`
          : 'EntryFieldTypes.Array<EntryFieldTypes.Symbol>'
      },

      Link: () => {
        if (items.linkType === 'Asset') return 'EntryFieldTypes.AssetLink[]'
        if (items.linkType !== 'Entry') return undefined

        const linked = extractLinkContentTypes(items.validations)
        const union = linked.map(getSkeletonName).join('> | EntryFieldTypes.EntryLink<')

        return linked.length
          ? `EntryFieldTypes.Array<EntryFieldTypes.EntryLink<${union}>>`
          : 'EntryFieldTypes.Array<EntryFieldTypes.EntryLink<EntrySkeletonType>>'
      },

      ResourceLink: () => 'EntryFieldTypes.Array<EntryFieldTypes.EntryResourceLink<any>>',
    }

    return arrayHandlers[items.type]?.()
  },

  Link: resolveLinkField,

  ResourceLink: (field) => {
    const resolved = resolveLinkField(field)
    return resolved ?? 'EntryFieldTypes.EntryResourceLink<any>'
  },
}

const generateFieldType = (field: ContentFields): string =>
  FIELD_TYPE_HANDLERS[field.type]?.(field) ?? FIELD_MAPPER[field.type] ?? RAW_FALLBACK

// -----------------------------
// Parsed field-type generation
// -----------------------------

const resolveParsedLinkField = (field: ContentFields) => {
  const { linkType, validations } = field

  const handlers: Record<string, () => string> = {
    Asset: () => 'AssetFields',
    Entry: () => {
      const linked = extractLinkContentTypes(validations)
      const union = linked.map(getFieldsName).join(' | ')
      return linked.length ? union : 'ContentfulParsedEntry'
    },
  }

  return linkType ? handlers[linkType]?.() : undefined
}

const PARSED_TYPE_HANDLERS: Record<string, (field: ContentFields) => string | undefined> = {
  Symbol: (field) => {
    const literals = extractInValues(field.validations)
    return literals.length ? literals.map(toLiteral).join(' | ') : 'string'
  },

  Text: () => 'string',
  Boolean: () => 'boolean',
  Integer: () => 'number',
  Number: () => 'number',
  Date: () => 'string',
  Location: () => '{ lat: number; lon: number }',
  RichText: () => 'RichTextDocument',
  Object: () => PARSED_FALLBACK,

  Array: (field) => {
    const items = field.items
    if (!items) return undefined

    const arrayHandlers: Record<string, () => string | undefined> = {
      Symbol: () => {
        const literals = extractInValues(items.validations)
        const inner = literals.length ? literals.map(toLiteral).join(' | ') : 'string'
        return `Array<${inner}>`
      },

      Link: () => {
        if (items.linkType === 'Asset') return 'AssetFields[]'
        if (items.linkType !== 'Entry') return undefined

        const linked = extractLinkContentTypes(items.validations)
        const union = linked.map(getFieldsName).join(' | ')
        return linked.length ? `Array<${union}>` : 'Array<ContentfulParsedEntry>'
      },

      ResourceLink: () => 'Array<ContentfulParsedEntry>',
    }

    return arrayHandlers[items.type]?.()
  },

  Link: resolveParsedLinkField,
  ResourceLink: resolveParsedLinkField,
}

const generateParsedFieldType = (field: ContentFields): string =>
  PARSED_TYPE_HANDLERS[field.type]?.(field) ?? PARSED_FALLBACK

// -----------------------------
// Output assembly
// -----------------------------

type ContentTypeShape = {
  sys: { id: string }
  fields: ContentFields[]
}

const appendContentType = (lines: string[], ct: ContentTypeShape) => {
  const interfaceName = getInterfaceName(ct.sys.id)
  const skeletonName = getSkeletonName(ct.sys.id)
  const entryName = getEntryName(ct.sys.id)
  const fieldsName = getFieldsName(ct.sys.id)

  lines.push(`/******* ${ct.sys.id} *******/`)
  lines.push(`export interface ${interfaceName} {`)
  ct.fields.forEach((field: ContentFields) => {
    const optional = field.required ? '' : '?'
    lines.push(`  ${field.id}${optional}: ${generateFieldType(field)};`)
  })
  lines.push('};')

  lines.push(
    `export type ${skeletonName} = EntrySkeletonType<${interfaceName}, ${getContentTypeName()}.${ct.sys.id}>;`,
    `export type ${entryName} = Entry<${skeletonName}, 'WITHOUT_UNRESOLVABLE_LINKS'>;`
  )

  lines.push(`export type ${fieldsName} = {`)
  lines.push(`  sysType: '${ct.sys.id}';`)
  lines.push(`  sysId: string;`)
  ct.fields.forEach((field: ContentFields) => {
    const optional = field.required ? '' : '?'
    lines.push(`  ${field.id}${optional}: ${generateParsedFieldType(field)};`)
  })
  lines.push('} & ContentfulParsedEntry;', '')
}

// -----------------------------
// Public API
// -----------------------------

export async function generateContentfulTypes(options: {
  accessToken: string
  spaceId: string
  environmentId: string
  outputDir?: string
}) {
  const { accessToken, spaceId, environmentId, outputDir = OUTPUT_DIR } = options

  const client = createClient({ accessToken })
  const contentTypes = await client.contentType.getMany({
    spaceId,
    environmentId,
    query: { limit: 1000 },
  })

  const filename = path.join(outputDir, OUTPUT_FILE)

  const lines: string[] = [
    '/* eslint-disable -- auto generated */',
    '',
    '/* This file was auto-generated. Please do not edit. */',
    '',
    "import type { Document as RichTextDocument } from '@contentful/rich-text-types'",
    "import type { AssetFields, Entry, EntryFieldTypes, EntrySkeletonType } from 'contentful'",
    '',
    '/** Base type for all parsed Contentful entries */',
    'export type ContentfulParsedEntry = {',
    '  sysType: string;',
    '  sysId: string;',
    '  [key: string]: unknown;',
    '};',
    '',
    `export enum ${getContentTypeName()} {`,
    ...contentTypes.items.map((ct) => `  ${ct.sys.id} = '${ct.sys.id}',`),
    '};',
    '',
  ]

  contentTypes.items.forEach((ct) => {
    appendContentType(lines, ct)
  })

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true })
  }

  fs.writeFileSync(filename, lines.join('\n'))
  console.log(`✅ Generated Contentful types → ${filename}`)

  return { filename, count: contentTypes.items.length }
}

// -----------------------------
// CLI runner
// -----------------------------

async function main() {
  const spaceId = process.env.CONTENTFUL_SPACE_ID
  const environmentId = process.env.CONTENTFUL_ENV_ID || 'master'
  const accessToken = process.env.CONTENTFUL_MANAGEMENT_ACCESS_TOKEN

  if (!spaceId || !environmentId || !accessToken) {
    console.error(
      '❌ Missing required env vars: CONTENTFUL_SPACE_ID, CONTENTFUL_ENV_ID, CONTENTFUL_MANAGEMENT_ACCESS_TOKEN'
    )
    process.exit(1)
  }

  try {
    await generateContentfulTypes({ accessToken, spaceId, environmentId })
  } catch (err) {
    console.error('❌ Failed to generate Contentful types:', err)
    process.exit(1)
  }
}

main()
