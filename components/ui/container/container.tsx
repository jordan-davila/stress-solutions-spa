import { cn } from '@utils'

type ContainerProps = React.ComponentPropsWithoutRef<'div'> & {
  /** Remove max-width constraint for full-bleed sections */
  fullBleed?: boolean
  outerClassName?: string
  as?: React.ElementType
}

export function Container({
  children,
  className,
  outerClassName,
  fullBleed = false,
  as: Tag = 'section',
  ...props
}: ContainerProps) {
  return (
    <Tag className={cn('w-full', outerClassName)} {...props}>
      {!fullBleed ? <div className={cn('ui-container', className)}>{children}</div> : children}
    </Tag>
  )
}
