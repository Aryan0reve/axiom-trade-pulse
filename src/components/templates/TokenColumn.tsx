'use client'

import { memo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TokenTable } from '@/components/organisms/TokenTable'
import { TokenCategory } from '@/features/tokens/types'
import { useTokenFilters } from '@/features/tokens/hooks/useTokenFilters'
import { Badge } from '@/components/ui/badge'

interface TokenColumnProps {
  category: TokenCategory
  title: string
  description?: string
}

export const TokenColumn = memo(function TokenColumn({
  category,
  title,
  description
}: TokenColumnProps) {
  const tokens = useTokenFilters(category)

  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl">{title}</CardTitle>
          <Badge variant="secondary" className="ml-2">
            {tokens.length}
          </Badge>
        </div>
        {description && (
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        )}
      </CardHeader>
      <CardContent className="flex-1 overflow-auto">
        <TokenTable tokens={tokens} />
      </CardContent>
    </Card>
  )
})
