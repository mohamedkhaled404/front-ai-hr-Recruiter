import type { SelectHTMLAttributes } from 'react'
import { cn } from '@/shared/utils/cn'

interface SelectOption {
  label: string
  value: string
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  options: SelectOption[]
}

export function Select({ label, options, className, id, ...props }: SelectProps) {
  const selectId = id ?? props.name

  return (
    <div className="w-full space-y-2">
      {label ? (
        <label htmlFor={selectId} className="block text-sm font-medium text-text">
          {label}
        </label>
      ) : null}
      <select
        id={selectId}
        className={cn(
          'h-11 w-full rounded-xl border border-border bg-surface px-4 text-sm text-text outline-none transition-colors focus:border-primary-500 focus:ring-2 focus:ring-primary-100',
          className,
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}
