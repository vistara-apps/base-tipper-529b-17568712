'use client'

import { HTMLAttributes, forwardRef } from 'react'

export interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  value: number
  max?: number
  variant?: 'default' | 'green'
}

const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(
  ({ className, value, max = 100, variant = 'default', ...props }, ref) => {
    const percentage = Math.min(Math.max(0, value), max) / max * 100
    
    const variantClasses = {
      default: 'bg-primary',
      green: 'bg-green-500',
    }
    
    return (
      <div
        ref={ref}
        className={`w-full h-2 bg-muted rounded-full overflow-hidden ${className}`}
        {...props}
      >
        <div
          className={`h-full ${variantClasses[variant]}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    )
  }
)
ProgressBar.displayName = 'ProgressBar'

export { ProgressBar }

