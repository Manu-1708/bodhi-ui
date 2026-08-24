import type { ComponentType, ReactNode } from 'react'

import { cn } from '../../lib/cn'

export interface PageHeaderProps {
  icon?: ComponentType<{ className?: string }>
  title: ReactNode
  leading?: ReactNode
  children?: ReactNode
  className?: string
}

export function PageHeader({ icon: Icon, title, leading, children, className }: PageHeaderProps) {
  return (
    <header
      className={cn(
        'flex h-14 shrink-0 items-center gap-3 border-b border-[var(--bui-border)] px-4',
        className,
      )}
    >
      {leading}
      {Icon && <Icon className="size-4 shrink-0 text-[var(--bui-primary)]" />}
      <h1 className="truncate text-base font-medium text-[var(--bui-foreground)]">{title}</h1>
      {children && <div className="ml-auto flex items-center gap-2">{children}</div>}
    </header>
  )
}
