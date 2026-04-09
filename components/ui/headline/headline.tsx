import { cn } from '@utils'
import type { HTMLAttributes } from 'react'
import * as React from 'react'

export type HeadlineProps = {
  /** Headline text (alternative to children) */
  headline?: string
  children?: React.ReactNode
  /** Heading level */
  level?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
} & HTMLAttributes<HTMLHeadingElement>

export function Headline({
  headline,
  level: Tag = 'h1',
  children,
  className,
  ...rest
}: HeadlineProps) {
  const content = children ?? headline

  if (!content) return null

  return (
    <Tag className={cn(className)} {...rest}>
      {content}
    </Tag>
  )
}
