'use client'

import { memo, useState } from 'react'
import { TableCell, TableRow } from '@/components/ui/table'
import { Token } from '@/features/tokens/types'
import { TokenLogo } from '@/components/atoms/TokenLogo'
import { PriceDisplay } from '@/components/atoms/PriceDisplay'
import { PercentageChange } from '@/components/atoms/PercentageChange'
import { formatNumber, formatAge, truncateAddress } from '@/lib/utils'
import { useAppSelector } from '@/lib/hooks'
import { Copy, ExternalLink } from 'lucide-react'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { copyToClipboard } from '@/lib/utils'

interface TokenTableRowProps {
  token: Token
  index: number
  onClick: () => void
}

export const TokenTableRow = memo(function TokenTableRow({
  token,
  index,
  onClick
}: TokenTableRowProps) {
  const [copied, setCopied] = useState(false)
  const priceUpdate = useAppSelector((state) => state.tokens.priceUpdates[token.id])

  const handleCopyAddress = (e: React.MouseEvent) => {
    e.stopPropagation()
    copyToClipboard(token.contractAddress)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <TableRow 
      className="cursor-pointer hover:bg-accent/50 transition-colors"
      onClick={onClick}
    >
      <TableCell className="font-medium text-muted-foreground">
        {index + 1}
      </TableCell>
      
      <TableCell>
        <div className="flex items-center gap-2">
          <TokenLogo src={token.logo} symbol={token.symbol} size="sm" />
          <div className="min-w-0">
            <div className="font-medium text-sm truncate">{token.name}</div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <span>{token.symbol}</span>
              <span>•</span>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      onClick={handleCopyAddress}
                      className="hover:text-foreground transition-colors inline-flex items-center gap-1"
                    >
                      {truncateAddress(token.contractAddress)}
                      {copied ? (
                        <span className="text-green-500 text-xs">✓</span>
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{copied ? 'Copied!' : 'Click to copy address'}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>
        </div>
      </TableCell>

      <TableCell className="text-right">
        <PriceDisplay 
          price={token.price} 
          change={priceUpdate ? priceUpdate.current - priceUpdate.previous : undefined}
        />
      </TableCell>

      <TableCell className="text-right">
        <PercentageChange value={token.priceChange24h} />
      </TableCell>

      <TableCell className="text-right font-mono text-sm">
        ${formatNumber(token.marketCap)}
      </TableCell>

      <TableCell className="text-right font-mono text-sm">
        ${formatNumber(token.volume24h)}
      </TableCell>

      <TableCell className="text-right font-mono text-sm">
        ${formatNumber(token.liquidity)}
      </TableCell>

      <TableCell className="text-right font-mono text-sm">
        {formatNumber(token.holders, 0)}
      </TableCell>

      <TableCell className="text-right font-mono text-sm">
        <div className="flex flex-col items-end">
          <span>{formatNumber(token.transactions, 0)}</span>
          <span className="text-xs text-muted-foreground">
            {formatNumber(token.numBuys, 0)} / {formatNumber(token.numSells, 0)}
          </span>
        </div>
      </TableCell>

      <TableCell className="text-right text-sm text-muted-foreground">
        {formatAge(token.createdAt)}
      </TableCell>
    </TableRow>
  )
})
