'use client'

import { memo } from 'react'
import Image from 'next/image'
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

const sizeMap = {
  sm: 32,
  md: 40,
  lg: 48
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
        <Image 
          src={src} 
          alt={symbol}
          width={sizeMap[size]}
          height={sizeMap[size]}
          className="h-full w-full object-cover"
          onError={(e) => {
            const target = e.currentTarget as HTMLImageElement
            target.style.display = 'none'
            const fallback = target.nextElementSibling as HTMLElement
            if (fallback) fallback.style.display = 'flex'
          }}
        />
        <div style={{ display: 'none' }} className="absolute inset-0 items-center justify-center bg-primary/10 flex">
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
