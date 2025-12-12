'use client'

import { memo } from 'react'
import { Button } from '@/components/ui/button'
import { ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react'
import { Token } from '@/features/tokens/types'
import { useTokenSort } from '@/features/tokens/hooks/useTokenSort'
import { cn } from '@/lib/utils'

interface SortButtonProps {
  sortKey: keyof Token
  label: string
  className?: string
}

export const SortButton = memo(function SortButton({
  sortKey,
  label,
  className
}: SortButtonProps) {
  const { sort, handleSort } = useTokenSort()
  const isActive = sort.key === sortKey
  const direction = sort.direction

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => handleSort(sortKey)}
      className={cn(
        'h-8 gap-1 font-medium',
        isActive && 'text-primary',
        className
      )}
    >
      {label}
      {isActive ? (
        direction === 'asc' ? (
          <ArrowUp className="h-3 w-3" />
        ) : (
          <ArrowDown className="h-3 w-3" />
        )
      ) : (
        <ArrowUpDown className="h-3 w-3 opacity-50" />
      )}
    </Button>
  )
})
