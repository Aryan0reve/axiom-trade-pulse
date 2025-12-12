'use client'

import { memo, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { FilterSlider } from '@/components/molecules/FilterSlider'
import { useAppDispatch, useAppSelector } from '@/lib/hooks'
import { setFilters, resetFilters } from '@/features/tokens/tokenSlice'
import { Filter, X, Search } from 'lucide-react'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Badge } from '@/components/ui/badge'

export const FilterPanel = memo(function FilterPanel() {
  const dispatch = useAppDispatch()
  const filters = useAppSelector((state) => state.tokens.filters)
  const [isOpen, setIsOpen] = useState(false)

  const activeFiltersCount = Object.keys(filters).filter(
    (key) => key !== 'category' && filters[key as keyof typeof filters] !== undefined
  ).length

  const handleReset = () => {
    dispatch(resetFilters())
  }

  return (
    <div className="flex items-center gap-2">
      {/* Search */}
      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search tokens..."
          value={filters.searchQuery || ''}
          onChange={(e) => dispatch(setFilters({ searchQuery: e.target.value || undefined }))}
          className="pl-9"
        />
      </div>

      {/* Filter Popover */}
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" className="relative">
            <Filter className="h-4 w-4 mr-2" />
            Filters
            {activeFiltersCount > 0 && (
              <Badge 
                variant="secondary" 
                className="ml-2 h-5 w-5 p-0 flex items-center justify-center"
              >
                {activeFiltersCount}
              </Badge>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80" align="end">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Filters</h3>
              {activeFiltersCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleReset}
                >
                  <X className="h-4 w-4 mr-1" />
                  Clear all
                </Button>
              )}
            </div>

            {/* Age Filter */}
            <div>
              <Label className="text-sm font-medium mb-2 block">Age (minutes)</Label>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label className="text-xs text-muted-foreground">Min</Label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={filters.ageMin || ''}
                    onChange={(e) => dispatch(setFilters({ 
                      ageMin: e.target.value ? Number(e.target.value) : undefined 
                    }))}
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Max</Label>
                  <Input
                    type="number"
                    placeholder="1440"
                    value={filters.ageMax || ''}
                    onChange={(e) => dispatch(setFilters({ 
                      ageMax: e.target.value ? Number(e.target.value) : undefined 
                    }))}
                  />
                </div>
              </div>
            </div>

            {/* Top 10 Holders Filter */}
            <FilterSlider
              label="Top 10 Holders %"
              min={0}
              max={100}
              step={1}
              value={[filters.top10HoldersMin || 0, filters.top10HoldersMax || 100]}
              onChange={([min, max]) => dispatch(setFilters({
                top10HoldersMin: min > 0 ? min : undefined,
                top10HoldersMax: max < 100 ? max : undefined
              }))}
              formatValue={(v) => `${v}%`}
            />

            {/* Dev Holding Filter */}
            <FilterSlider
              label="Dev Holding %"
              min={0}
              max={100}
              step={1}
              value={[filters.devHoldingMin || 0, filters.devHoldingMax || 100]}
              onChange={([min, max]) => dispatch(setFilters({
                devHoldingMin: min > 0 ? min : undefined,
                devHoldingMax: max < 100 ? max : undefined
              }))}
              formatValue={(v) => `${v}%`}
            />

            {/* Holders Filter */}
            <div>
              <Label className="text-sm font-medium mb-2 block">Holders</Label>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label className="text-xs text-muted-foreground">Min</Label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={filters.holdersMin || ''}
                    onChange={(e) => dispatch(setFilters({ 
                      holdersMin: e.target.value ? Number(e.target.value) : undefined 
                    }))}
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Max</Label>
                  <Input
                    type="number"
                    placeholder="10000"
                    value={filters.holdersMax || ''}
                    onChange={(e) => dispatch(setFilters({ 
                      holdersMax: e.target.value ? Number(e.target.value) : undefined 
                    }))}
                  />
                </div>
              </div>
            </div>

            {/* Liquidity Filter */}
            <div>
              <Label className="text-sm font-medium mb-2 block">Liquidity ($)</Label>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label className="text-xs text-muted-foreground">Min</Label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={filters.liquidityMin || ''}
                    onChange={(e) => dispatch(setFilters({ 
                      liquidityMin: e.target.value ? Number(e.target.value) : undefined 
                    }))}
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Max</Label>
                  <Input
                    type="number"
                    placeholder="1000000"
                    value={filters.liquidityMax || ''}
                    onChange={(e) => dispatch(setFilters({ 
                      liquidityMax: e.target.value ? Number(e.target.value) : undefined 
                    }))}
                  />
                </div>
              </div>
            </div>

            {/* Apply Button */}
            <Button 
              className="w-full" 
              onClick={() => setIsOpen(false)}
            >
              Apply Filters
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
})
