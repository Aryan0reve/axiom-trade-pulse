'use client'

import { memo } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Token } from '@/features/tokens/types'
import { TokenLogo } from '@/components/atoms/TokenLogo'
import { PriceDisplay } from '@/components/atoms/PriceDisplay'
import { PercentageChange } from '@/components/atoms/PercentageChange'
import { StatusBadge } from '@/components/atoms/StatusBadge'
import { TokenStats } from '@/components/molecules/TokenStats'
import { Button } from '@/components/ui/button'
import { ExternalLink, Copy } from 'lucide-react'
import { truncateAddress, copyToClipboard } from '@/lib/utils'
import { useState } from 'react'

interface TokenModalProps {
  token: Token | null
  open: boolean
  onClose: () => void
}

export const TokenModal = memo(function TokenModal({
  token,
  open,
  onClose
}: TokenModalProps) {
  const [copied, setCopied] = useState(false)

  if (!token) return null

  const handleCopyAddress = () => {
    copyToClipboard(token.contractAddress)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <TokenLogo src={token.logo} symbol={token.symbol} size="lg" />
            <div className="flex-1">
              <DialogTitle className="text-2xl">{token.name}</DialogTitle>
              <DialogDescription className="text-base">
                {token.symbol}
              </DialogDescription>
            </div>
            <StatusBadge category={token.category} />
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Price Section */}
          <div className="flex items-center justify-between p-4 bg-accent/50 rounded-lg">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Current Price</p>
              <PriceDisplay price={token.price} className="text-2xl" />
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground mb-1">24h Change</p>
              <PercentageChange value={token.priceChange24h} className="text-xl" />
            </div>
          </div>

          {/* Contract Address */}
          <div>
            <p className="text-sm text-muted-foreground mb-2">Contract Address</p>
            <div className="flex items-center gap-2">
              <code className="flex-1 p-2 bg-accent rounded text-sm font-mono truncate">
                {token.contractAddress}
              </code>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyAddress}
              >
                {copied ? (
                  <>
                    <span className="text-green-500 mr-1">✓</span> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 mr-1" /> Copy
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                size="sm"
                asChild
              >
                <a
                  href={`https://solscan.io/token/${token.contractAddress}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4 mr-1" /> View
                </a>
              </Button>
            </div>
          </div>

          {/* Token Statistics */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Token Statistics</h3>
            <TokenStats token={token} />
          </div>

          {/* Bonding Curve Progress (for final-stretch) */}
          {token.category === 'final-stretch' && (
            <div>
              <h3 className="text-lg font-semibold mb-3">Bonding Curve Progress</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Progress to Migration</span>
                  <span className="font-medium">{token.bondingCurveProgress.toFixed(2)}%</span>
                </div>
                <div className="h-3 bg-accent rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-yellow-500 to-green-500 transition-all duration-500"
                    style={{ width: `${token.bondingCurveProgress}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  {token.bondingCurveProgress >= 99 
                    ? 'Almost ready to migrate!' 
                    : `${(100 - token.bondingCurveProgress).toFixed(2)}% remaining`}
                </p>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button className="flex-1" size="lg">
              Trade Now
            </Button>
            <Button variant="outline" size="lg">
              Add to Watchlist
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
})
