'use client'

import { memo } from 'react'
import { Coins } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TokenLogoProps {
  src?: string
  symbol: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeClasses = {
  sm: 'h-8 w-8 text-sm',
  md: 'h-10 w-10 text-base',
  lg: 'h-12 w-12 text-lg'
}

export const TokenLogo = memo(function TokenLogo({ 
  src, 
  symbol, 
  size = 'md',
  className 
}: TokenLogoProps) {
  if (src) {
    return (
      <div className={cn('relative overflow-hidden rounded-full', sizeClasses[size], className)}>
        <img 
          src={src} 
          alt={symbol}
          className="h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
            e.currentTarget.nextElementSibling?.classList.remove('hidden')
          }}
        />
        <div className="absolute inset-0 items-center justify-center bg-primary/10 flex">
          <Coins className="h-1/2 w-1/2 text-primary" />
        </div>
      </div>
    )
  }

  return (
    <div className={cn(
      'flex items-center justify-center rounded-full bg-primary/10',
      sizeClasses[size],
      className
    )}>
      <Coins className="h-1/2 w-1/2 text-primary" />
    </div>
  )
})
