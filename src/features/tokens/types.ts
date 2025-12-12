export type TokenCategory = 'new' | 'final-stretch' | 'migrated'

export interface Token {
  id: string
  contractAddress: string
  name: string
  symbol: string
  price: number
  priceChange24h: number
  marketCap: number
  volume24h: number
  liquidity: number
  transactions: number
  numBuys: number
  numSells: number
  holders: number
  top10HoldersPercent: number
  devHoldingPercent: number
  snipersPercent: number
  insidersPercent: number
  bundlePercent: number
  proTradersPercent: number
  bondingCurveProgress: number
  category: TokenCategory
  createdAt: string
  logo?: string
}

export interface TokenFilters {
  category: TokenCategory | 'all'
  searchQuery?: string
  ageMin?: number
  ageMax?: number
  top10HoldersMin?: number
  top10HoldersMax?: number
  devHoldingMin?: number
  devHoldingMax?: number
  snipersMin?: number
  snipersMax?: number
  insidersMin?: number
  insidersMax?: number
  bundleMin?: number
  bundleMax?: number
  holdersMin?: number
  holdersMax?: number
  proTradersMin?: number
  proTradersMax?: number
  liquidityMin?: number
  liquidityMax?: number
  volumeMin?: number
  volumeMax?: number
  marketCapMin?: number
  marketCapMax?: number
  txnsMin?: number
  txnsMax?: number
  numBuysMin?: number
  numBuysMax?: number
  numSellsMin?: number
  numSellsMax?: number
}

export interface SortConfig {
  key: keyof Token
  direction: 'asc' | 'desc'
}

export interface PriceUpdate {
  tokenId: string
  price: number
  priceChange: number
  timestamp: number
}

export interface TokenColumnProps {
  category: TokenCategory
  title: string
}
