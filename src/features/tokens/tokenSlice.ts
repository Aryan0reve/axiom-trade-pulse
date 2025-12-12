import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Token, TokenFilters, SortConfig, PriceUpdate } from './types'
import { initialMockData } from '@/lib/mockData'

interface PriceUpdateInfo {
  previous: number
  current: number
  timestamp: number
}

interface TokenState {
  items: Token[]
  filters: TokenFilters
  sort: SortConfig
  loading: boolean
  error: string | null
  priceUpdates: Record<string, PriceUpdateInfo>
}

const initialState: TokenState = {
  items: initialMockData,
  filters: {
    category: 'all',
  },
  sort: {
    key: 'createdAt',
    direction: 'desc',
  },
  loading: false,
  error: null,
  priceUpdates: {},
}

const tokenSlice = createSlice({
  name: 'tokens',
  initialState,
  reducers: {
    setTokens(state, action: PayloadAction<Token[]>) {
      state.items = action.payload
      state.loading = false
    },
    addToken(state, action: PayloadAction<Token>) {
      state.items.unshift(action.payload)
    },
    updateTokenPrice(state, action: PayloadAction<PriceUpdate>) {
      const { tokenId, priceChange } = action.payload
      const token = state.items.find((t) => t.id === tokenId)
      
      if (token) {
        const previousPrice = token.price
        const newPrice = previousPrice * (1 + priceChange / 100)
        
        token.price = newPrice
        token.priceChange24h = priceChange
        
        // Store price update for animation
        state.priceUpdates[tokenId] = {
          previous: previousPrice,
          current: newPrice,
          timestamp: action.payload.timestamp,
        }
      }
    },
    clearPriceUpdate(state, action: PayloadAction<string>) {
      delete state.priceUpdates[action.payload]
    },
    setFilters(state, action: PayloadAction<Partial<TokenFilters>>) {
      state.filters = { ...state.filters, ...action.payload }
    },
    resetFilters(state) {
      state.filters = { category: 'all' }
    },
    setSort(state, action: PayloadAction<SortConfig>) {
      state.sort = action.payload
    },
    toggleSortDirection(state) {
      state.sort.direction = state.sort.direction === 'asc' ? 'desc' : 'asc'
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload
    },
  },
})

export const {
  setTokens,
  addToken,
  updateTokenPrice,
  clearPriceUpdate,
  setFilters,
  resetFilters,
  setSort,
  toggleSortDirection,
  setLoading,
  setError,
} = tokenSlice.actions

export default tokenSlice.reducer
