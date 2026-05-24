import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-accent/50 active:scale-95",
  {
    variants: {
      variant: {
        default: 'bg-white text-black hover:bg-white/90 shadow-lg hover:shadow-glow-lg',
        primary: 'bg-accent text-black hover:bg-accent-dark shadow-lg hover:shadow-glow-lg',
        secondary: 'bg-background-secondary border border-border-light text-white hover:bg-background-tertiary',
        glass: 'bg-glass border border-white/20 text-white hover:bg-glass-secondary backdrop-blur-glass',
        outline: 'border border-border-light text-white hover:bg-background-secondary',
        ghost: 'text-white hover:bg-background-secondary',
        link: 'text-accent underline-offset-4 hover:text-accent-dark',
        destructive: 'bg-error text-white hover:bg-red-600',
      },
      size: {
        default: 'h-11 px-6 py-2.5 text-sm',
        sm: 'h-9 px-4 py-2 text-xs',
        lg: 'h-12 px-8 py-3 text-base',
        xl: 'h-14 px-10 py-4 text-lg',
        icon: 'size-10',
        'icon-sm': 'size-8',
        'icon-lg': 'size-12',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : 'button'

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
