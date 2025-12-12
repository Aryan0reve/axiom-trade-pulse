'use client'

import { memo, useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { formatPrice } from '@/lib/utils'

interface PriceDisplayProps {
  price: number
  change?: number
  className?: string
}

export const PriceDisplay = memo(function PriceDisplay({ 
  price, 
  change,
  className 
}: PriceDisplayProps) {
  const [flash, setFlash] = useState<'up' | 'down' | null>(null)

  useEffect(() => {
    if (change !== undefined && change !== 0) {
      setFlash(change > 0 ? 'up' : 'down')
      const timer = setTimeout(() => setFlash(null), 500)
      return () => clearTimeout(timer)
    }
  }, [change])

  return (
    <span
      className={cn(
        'font-mono text-sm font-medium transition-all duration-500',
        flash === 'up' && 'text-green-500 animate-flash-green',
        flash === 'down' && 'text-red-500 animate-flash-red',
        !flash && 'text-foreground',
        className
      )}
    >
      ${formatPrice(price)}
    </span>
  )
})
