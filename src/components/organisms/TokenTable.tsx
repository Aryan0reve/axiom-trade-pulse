'use client'

import { memo, useState } from 'react'
import { Table, TableBody } from '@/components/ui/table'
import { TokenTableHeader } from './TokenTableHeader'
import { TokenTableRow } from './TokenTableRow'
import { TokenModal } from './TokenModal'
import { Token } from '@/features/tokens/types'
import { Skeleton } from '@/components/ui/skeleton'

interface TokenTableProps {
  tokens: Token[]
  loading?: boolean
}

export const TokenTable = memo(function TokenTable({ 
  tokens, 
  loading = false 
}: TokenTableProps) {
  const [selectedToken, setSelectedToken] = useState<Token | null>(null)

  if (loading) {
    return (
      <div className="space-y-2">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex gap-4 p-4">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (tokens.length === 0) {
    return (
      <div className="flex items-center justify-center h-[400px] text-muted-foreground">
        <div className="text-center">
          <p className="text-lg font-medium">No tokens found</p>
          <p className="text-sm mt-1">Try adjusting your filters</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TokenTableHeader />
          <TableBody>
            {tokens.map((token, index) => (
              <TokenTableRow
                key={token.id}
                token={token}
                index={index}
                onClick={() => setSelectedToken(token)}
              />
            ))}
          </TableBody>
        </Table>
      </div>

      <TokenModal
        token={selectedToken}
        open={!!selectedToken}
        onClose={() => setSelectedToken(null)}
      />
    </>
  )
})
