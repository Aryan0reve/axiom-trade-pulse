'use client'

import { memo } from 'react'
import { TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { SortButton } from '@/components/molecules/SortButton'

export const TokenTableHeader = memo(function TokenTableHeader() {
  return (
    <TableHeader>
      <TableRow>
        <TableHead className="w-[50px]">#</TableHead>
        <TableHead className="w-[250px]">Token</TableHead>
        <TableHead className="text-right">
          <SortButton sortKey="price" label="Price" />
        </TableHead>
        <TableHead className="text-right">
          <SortButton sortKey="priceChange24h" label="24h %" />
        </TableHead>
        <TableHead className="text-right">
          <SortButton sortKey="marketCap" label="Market Cap" />
        </TableHead>
        <TableHead className="text-right">
          <SortButton sortKey="volume24h" label="Volume" />
        </TableHead>
        <TableHead className="text-right">
          <SortButton sortKey="liquidity" label="Liquidity" />
        </TableHead>
        <TableHead className="text-right">
          <SortButton sortKey="holders" label="Holders" />
        </TableHead>
        <TableHead className="text-right">
          <SortButton sortKey="transactions" label="Txns" />
        </TableHead>
        <TableHead className="text-right">
          <SortButton sortKey="createdAt" label="Age" />
        </TableHead>
      </TableRow>
    </TableHeader>
  )
})
