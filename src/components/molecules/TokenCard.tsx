'use client'

import { memo } from 'react'
import { Card } from '@/components/ui/card'
import { Token } from '@/features/tokens/types'
import { TokenLogo } from '@/components/atoms/TokenLogo'
import { PriceDisplay } from '@/components/atoms/PriceDisplay'
import { PercentageChange } from '@/components/atoms/PercentageChange'
import { StatusBadge } from '@/components/atoms/StatusBadge'
import { formatNumber, formatAge } from '@/lib/utils'
import { Users, Droplet, Activity } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TokenCardProps {
  token: Token
  onClick?: () => void
  className?: string
}

export const TokenCard = memo(function TokenCard({ 
  token, 
  onClick,
  className 
}: TokenCardProps) {
  return (
    <Card 
      className={cn(
        'p-4 cursor-pointer hover:bg-accent/50 transition-colors',
        className
      )}
      onClick={onClick}
    >
      <div className="flex items-start gap-3">
        <TokenLogo src={token.logo} symbol={token.symbol} size="md" />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-sm truncate">{token.name}</h3>
              <StatusBadge category={token.category} />
            </div>
            <span className="text-xs text-muted-foreground">
              {formatAge(token.createdAt)}
            </span>
          </div>
          
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-muted-foreground">{token.symbol}</span>
            <span className="text-xs text-muted-foreground">•</span>
            <PriceDisplay price={token.price} />
            <PercentageChange value={token.priceChange24h} />
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="flex items-center gap-1">
              <Users className="h-3 w-3 text-muted-foreground" />
              <span className="text-muted-foreground">{formatNumber(token.holders, 0)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Droplet className="h-3 w-3 text-muted-foreground" />
              <span className="text-muted-foreground">${formatNumber(token.liquidity)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Activity className="h-3 w-3 text-muted-foreground" />
              <span className="text-muted-foreground">{formatNumber(token.transactions, 0)}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
})
