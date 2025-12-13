'use client'

import { useEffect, useRef } from 'react'
import { useAppDispatch, useAppSelector } from '@/lib/hooks'
import { updateTokenPrice } from '../tokenSlice'
import { MockWebSocket } from '@/lib/mockWebSocket'

export function useRealtimeTokens() {
  const dispatch = useAppDispatch()
  const tokens = useAppSelector((state) => state.tokens.items)
  const wsRef = useRef<MockWebSocket | null>(null)

  useEffect(() => {
    const tokenIds = tokens.map((t) => t.id)
    
    if (tokenIds.length === 0) return

    // Initialize WebSocket
    wsRef.current = new MockWebSocket(tokenIds)
    
    wsRef.current.connect((update) => {
      dispatch(updateTokenPrice(update))
    })

    // Cleanup
    return () => {
      wsRef.current?.disconnect()
    }
  }, [dispatch, tokens.length]) // Fixed dependency

  // Update token IDs when they change
  useEffect(() => {
    if (!wsRef.current) return
    const tokenIds = tokens.map((t) => t.id)
    wsRef.current.updateTokenIds(tokenIds)
  }, [tokens]) // This is fine
}
