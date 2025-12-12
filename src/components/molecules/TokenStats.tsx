'use client'

import { memo } from 'react'
import { Token } from '@/features/tokens/types'
import { formatNumber, formatCompact } from '@/lib/utils'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { Info } from 'lucide-react'

interface TokenStatsProps {
  token: Token
}

interface StatItemProps {
  label: string
  value: string | number
  tooltip?: string
  valueColor?: string
}

const StatItem = memo(function StatItem({ label, value, tooltip, valueColor }: StatItemProps) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-border last:border-b-0">
      <div className="flex items-center gap-1">
        <span className="text-sm text-muted-foreground">{label}</span>
        {tooltip && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger>
                <Info className="h-3 w-3 text-muted-foreground" />
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-xs max-w-xs">{tooltip}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
      <span className={`text-sm font-medium ${valueColor || 'text-foreground'}`}>
        {value}
      </span>
    </div>
  )
})

export const TokenStats = memo(function TokenStats({ token }: TokenStatsProps) {
  return (
    <div className="space-y-1">
      <StatItem 
        label="Market Cap" 
        value={`$${formatCompact(token.marketCap)}`}
        tooltip="Total market value of all tokens"
      />
      <StatItem 
        label="24h Volume" 
        value={`$${formatCompact(token.volume24h)}`}
        tooltip="Trading volume in the last 24 hours"
      />
      <StatItem 
        label="Liquidity" 
        value={`$${formatCompact(token.liquidity)}`}
        tooltip="Available liquidity for trading"
      />
      <StatItem 
        label="Holders" 
        value={formatNumber(token.holders, 0)}
        tooltip="Number of unique token holders"
      />
      <StatItem 
        label="Transactions" 
        value={formatNumber(token.transactions, 0)}
        tooltip="Total number of transactions"
      />
      <StatItem 
        label="Buys / Sells" 
        value={`${formatNumber(token.numBuys, 0)} / ${formatNumber(token.numSells, 0)}`}
        tooltip="Number of buy vs sell transactions"
      />
      <StatItem 
        label="Top 10 Holders" 
        value={`${token.top10HoldersPercent.toFixed(1)}%`}
        tooltip="Percentage held by top 10 holders"
        valueColor={token.top10HoldersPercent > 50 ? 'text-red-500' : 'text-green-500'}
      />
      <StatItem 
        label="Dev Holding" 
        value={`${token.devHoldingPercent.toFixed(1)}%`}
        tooltip="Percentage held by developers"
        valueColor={token.devHoldingPercent > 20 ? 'text-red-500' : 'text-green-500'}
      />
      <StatItem 
        label="Snipers" 
        value={`${token.snipersPercent.toFixed(1)}%`}
        tooltip="Percentage of sniper wallets"
      />
      <StatItem 
        label="Insiders" 
        value={`${token.insidersPercent.toFixed(1)}%`}
        tooltip="Percentage of insider wallets"
      />
      <StatItem 
        label="Bundle" 
        value={`${token.bundlePercent.toFixed(1)}%`}
        tooltip="Percentage of bundled transactions"
      />
      <StatItem 
        label="Pro Traders" 
        value={`${token.proTradersPercent.toFixed(1)}%`}
        tooltip="Percentage held by professional traders"
        valueColor={token.proTradersPercent > 20 ? 'text-green-500' : 'text-foreground'}
      />
      {token.category === 'final-stretch' && (
        <StatItem 
          label="Bonding Curve" 
          value={`${token.bondingCurveProgress.toFixed(1)}%`}
          tooltip="Progress towards migration"
          valueColor="text-yellow-500"
        />
      )}
    </div>
  )
})
