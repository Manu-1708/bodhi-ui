import type { ComponentProps } from 'react'

import { cn } from '../../lib/cn'

export interface InputProps extends ComponentProps<'input'> {
  invalid?: boolean
}

export function Input({ className, invalid, ...props }: InputProps) {
  return (
    <input
      aria-invalid={invalid}
      className={cn(
        'h-9 w-full rounded-none border border-[var(--bui-input-border)] bg-[var(--bui-input)] px-3 py-1 text-sm text-[var(--bui-foreground)] transition-colors outline-none',
        'placeholder:text-[var(--bui-muted-foreground)]',
        'focus-visible:ring-1 focus-visible:ring-[var(--bui-primary)]',
        'aria-invalid:border-[var(--bui-destructive)] aria-invalid:ring-1 aria-invalid:ring-[var(--bui-destructive)]',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}
