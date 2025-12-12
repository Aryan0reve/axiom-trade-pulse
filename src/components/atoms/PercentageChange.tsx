'use client'

import { memo } from 'react'
import { ArrowUp, ArrowDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatPercentage } from '@/lib/utils'

interface PercentageChangeProps {
  value: number
  className?: string
  showIcon?: boolean
}

export const PercentageChange = memo(function PercentageChange({ 
  value, 
  className,
  showIcon = true
}: PercentageChangeProps) {
  const isPositive = value >= 0

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 text-xs font-medium',
        isPositive ? 'text-green-500' : 'text-red-500',
        className
      )}
    >
      {showIcon && (
        isPositive ? (
          <ArrowUp className="h-3 w-3" />
        ) : (
          <ArrowDown className="h-3 w-3" />
        )
      )}
      {formatPercentage(value)}
    </span>
  )
})
