import { useId, type ReactNode } from 'react'

import { cn } from '../../lib/cn'
import { Input, type InputProps } from './input'
import { Label } from './label'

export interface FieldProps extends InputProps {
  label?: ReactNode
  error?: ReactNode
  labelClassName?: string
  inputClassName?: string
  wrapperClassName?: string
}

export function Field({
  id,
  label,
  error,
  labelClassName,
  inputClassName,
  wrapperClassName,
  ...inputProps
}: FieldProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div className={cn('flex flex-col gap-2', wrapperClassName)}>
      {label && (
        <Label htmlFor={inputId} className={labelClassName}>
          {label}
        </Label>
      )}
      <Input id={inputId} invalid={!!error} className={inputClassName} {...inputProps} />
      <p className="min-h-4 text-xs text-[var(--bui-destructive)]">{error}</p>
    </div>
  )
}
