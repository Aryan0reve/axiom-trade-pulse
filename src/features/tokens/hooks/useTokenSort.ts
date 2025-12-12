'use client'

import { useCallback } from 'react'
import { useAppDispatch, useAppSelector } from '@/lib/hooks'
import { setSort } from '../tokenSlice'
import { Token } from '../types'

export function useTokenSort() {
  const dispatch = useAppDispatch()
  const sort = useAppSelector((state) => state.tokens.sort)

  const handleSort = useCallback((key: keyof Token) => {
    if (sort.key === key) {
      // Toggle direction if same key
      dispatch(setSort({
        key,
        direction: sort.direction === 'asc' ? 'desc' : 'asc'
      }))
    } else {
      // Default to desc for new key
      dispatch(setSort({
        key,
        direction: 'desc'
      }))
    }
  }, [sort, dispatch])

  return { sort, handleSort }
}
