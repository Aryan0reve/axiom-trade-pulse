'use client'

import { useMemo } from 'react'
import { useAppSelector } from '@/lib/hooks'
import { Token, TokenCategory } from '../types'

export function useTokenFilters(category?: TokenCategory) {
  const tokens = useAppSelector((state) => state.tokens.items)
  const filters = useAppSelector((state) => state.tokens.filters)
  const sort = useAppSelector((state) => state.tokens.sort)

  const filteredTokens = useMemo(() => {
    let filtered = [...tokens]

    // Category filter
    if (category) {
      filtered = filtered.filter((token) => token.category === category)
    } else if (filters.category !== 'all') {
      filtered = filtered.filter((token) => token.category === filters.category)
    }

    // Search filter
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase()
      filtered = filtered.filter((token) =>
        token.name.toLowerCase().includes(query) ||
        token.symbol.toLowerCase().includes(query) ||
        token.contractAddress.toLowerCase().includes(query)
      )
    }

    // Age filter
    if (filters.ageMin !== undefined || filters.ageMax !== undefined) {
      filtered = filtered.filter((token) => {
        const ageMinutes = (Date.now() - new Date(token.createdAt).getTime()) / 60000
        if (filters.ageMin !== undefined && ageMinutes < filters.ageMin) return false
        if (filters.ageMax !== undefined && ageMinutes > filters.ageMax) return false
        return true
      })
    }

    // Numeric range filters
    const numericFilters: Array<keyof Token> = [
      'top10HoldersPercent', 'devHoldingPercent', 'snipersPercent', 
      'insidersPercent', 'bundlePercent', 'proTradersPercent',
      'holders', 'liquidity', 'volume24h', 'marketCap', 'transactions',
      'numBuys', 'numSells'
    ]

    numericFilters.forEach((key) => {
      const minKey = `${key}Min` as keyof typeof filters
      const maxKey = `${key}Max` as keyof typeof filters
      const min = filters[minKey] as number | undefined
      const max = filters[maxKey] as number | undefined

      if (min !== undefined || max !== undefined) {
        filtered = filtered.filter((token) => {
          const value = token[key] as number
          if (min !== undefined && value < min) return false
          if (max !== undefined && value > max) return false
          return true
        })
      }
    })

    // Sorting
    filtered.sort((a, b) => {
      const aVal = a[sort.key]
      const bVal = b[sort.key]
      
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sort.direction === 'asc' 
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal)
      }
      
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sort.direction === 'asc' ? aVal - bVal : bVal - aVal
      }
      
      return 0
    })

    return filtered
  }, [tokens, filters, sort, category])

  return filteredTokens
}
