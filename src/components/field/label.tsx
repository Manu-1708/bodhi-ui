import type { ComponentProps } from 'react'

import { cn } from '../../lib/cn'

export function Label({ className, ...props }: ComponentProps<'label'>) {
  return (
    <label
      className={cn(
        'text-[11px] font-medium tracking-wide text-[var(--bui-muted-foreground)] uppercase',
        className,
      )}
      {...props}
    />
  )
}
