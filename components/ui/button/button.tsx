import { Slot } from '@radix-ui/react-slot'
import { cn } from '@utils'
import { type VariantProps, cva } from 'class-variance-authority'
import * as React from 'react'
import { Star } from '@ui/components'

export type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    hideStar?: boolean
  }

const buttonVariants = cva(
  'inline-flex items-center gap-5 rounded-max border-[1.5px] border-primary px-6 py-[19px] text-body-sm font-medium uppercase transition-colors',
  {
    variants: {
      variant: {
        brown: 'bg-primary text-background hover:bg-transparent hover:text-primary',
        yellow: 'bg-accent text-primary hover:bg-primary hover:text-background',
        outline: 'bg-transparent text-primary hover:bg-primary hover:text-background',
      },
    },
    defaultVariants: {
      variant: 'brown',
    },
  }
)

export function Button({
  className,
  variant,
  asChild = false,
  hideStar = false,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const star = !hideStar && <Star className="h-3.5 w-3.5 shrink-0" />

  if (asChild && React.isValidElement<Record<string, unknown>>(children)) {
    return React.cloneElement(children, {
      ...props,
      className: cn(
        buttonVariants({ variant, className }),
        children.props.className as string | undefined
      ),
    }, children.props.children as React.ReactNode, star)
  }

  return (
    <button
      data-slot="button"
      className={cn(buttonVariants({ variant, className }))}
      disabled={disabled}
      {...props}
    >
      {children}
      {star}
    </button>
  )
}
