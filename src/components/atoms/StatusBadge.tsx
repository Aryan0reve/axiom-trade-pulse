'use client'

import { memo } from 'react'
import { Badge } from '@/components/ui/badge'
import { TokenCategory } from '@/features/tokens/types'
import { cn } from '@/lib/utils'

interface StatusBadgeProps {
  category: TokenCategory
  className?: string
}

const categoryConfig = {
  'new': {
    label: 'New',
    variant: 'default' as const,
    className: 'bg-blue-500/10 text-blue-500 hover:bg-blue-500/20'
  },
  'final-stretch': {
    label: 'Final Stretch',
    variant: 'secondary' as const,
    className: 'bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20'
  },
  'migrated': {
    label: 'Migrated',
    variant: 'outline' as const,
    className: 'bg-green-500/10 text-green-500 hover:bg-green-500/20'
  }
}

export const StatusBadge = memo(function StatusBadge({ 
  category, 
  className 
}: StatusBadgeProps) {
  const config = categoryConfig[category]

  return (
    <Badge 
      variant={config.variant}
      className={cn(config.className, className)}
    >
      {config.label}
    </Badge>
  )
})
