import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'

import { cn } from '../../lib/cn'

export const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2 rounded-none text-sm font-medium whitespace-nowrap uppercase transition-all outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-[3px] focus-visible:ring-[var(--bui-primary)]/50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4',
  {
    variants: {
      variant: {
        default:
          'bg-[linear-gradient(97.43deg,_var(--bui-primary)_-22.94%,_var(--bui-muted-foreground)_117.86%)] text-white hover:opacity-80',
        outline:
          'border border-[var(--bui-primary)] bg-[var(--bui-primary)]/10 text-[var(--bui-primary)] hover:bg-[var(--bui-primary)]/20',
        outline_sec:
          'border border-[var(--bui-secondary)] bg-transparent text-[var(--bui-secondary)] hover:bg-[var(--bui-secondary)]/10',
        secondary: 'bg-[var(--bui-secondary)] text-[var(--bui-foreground)] hover:opacity-90',
        destructive: 'bg-[var(--bui-destructive)] text-white hover:opacity-90',
        ghost: 'text-[var(--bui-foreground)] hover:bg-[var(--bui-muted-foreground)]/10',
        link: 'text-[var(--bui-primary)] underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-9 px-4 py-2',
        sm: 'h-8 gap-1.5 px-3 text-xs',
        xs: 'h-7 gap-1 px-2.5 text-xs',
        lg: 'h-11 px-6',
        icon: 'size-9 shrink-0 p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends ComponentProps<'button'>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button'

  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />
}
