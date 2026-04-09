import { type Options, documentToReactComponents } from '@contentful/rich-text-react-renderer'
import type { Document } from '@contentful/rich-text-types'
import { cn } from '@utils'
import type { HTMLAttributes } from 'react'

export type TextProps = {
  /** Rich text document from Contentful */
  text?: Document | string | null
  /** Custom rich text rendering options */
  renderOptions?: Options
} & HTMLAttributes<HTMLDivElement>

export function Text({ text, renderOptions, className, ...props }: TextProps) {
  if (!text) return null

  if (typeof text === 'string') {
    return (
      <div className={cn(className)} {...props}>
        {text}
      </div>
    )
  }

  return (
    <div className={cn(className)} {...props}>
      {documentToReactComponents(text, renderOptions)}
    </div>
  )
}
