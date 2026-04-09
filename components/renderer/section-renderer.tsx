import { toArray } from '@utils'
import type { ParsedEntry } from '@services/contentful/parser'
import { SectionMapper } from './section-mapper'

export type BaseSectionProps<T = unknown> = {
  sysId: string
  pageSysId: string
  isFirst: boolean
  isLast: boolean
  fields: T
}

type SectionRendererProps = {
  /** The page's body/sections array from Contentful */
  sections: ParsedEntry[] | ParsedEntry | null | undefined
  /** The page's sysId for context */
  pageSysId: string
}

export function SectionRenderer({ sections, pageSysId }: SectionRendererProps) {
  const items = toArray(sections)

  return items.map((section, index) => {
    const { sysType, sysId } = section
    // For sectionBlock, route by variant instead of content type
    const key = sysType === 'sectionBlock' ? ((section.variant as string) ?? sysType) : sysType
    const Component = SectionMapper[key] ?? null
    const isFirst = index === 0
    const isLast = index === items.length - 1

    return Component ? (
      <Component
        key={sysId}
        sysId={sysId}
        pageSysId={pageSysId}
        fields={section}
        isFirst={isFirst}
        isLast={isLast}
      />
    ) : (
      <div
        key={sysId || index}
        className="block w-full bg-gray-100 p-8 text-center text-sm text-gray-500"
      >
        Missing section: <span className="font-bold text-red-500">{sysType}</span>
      </div>
    )
  })
}
