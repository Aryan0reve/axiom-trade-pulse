import { Token, TokenCategory } from '@/features/tokens/types'

const tokenNames = [
  'Solana Cat', 'Moon Doge', 'Pepe Coin', 'Bonk Inu', 'Floki Inu',
  'Baby Doge', 'Shiba 2.0', 'Safe Moon', 'ElonGate', 'Hoge Finance',
  'Kishu Inu', 'Akita Inu', 'Safemars', 'Fox Finance', 'Pitbull',
  'Hokkaidu Inu', 'Corgi Coin', 'Samoyed', 'Husky Token', 'Dachshund',
  'Pug Token', 'Beagle Coin', 'Bulldog', 'Chihuahua', 'Poodle Finance',
  'Labrador', 'Golden Coin', 'Rottweiler', 'Doberman', 'Boxer Token',
  'Great Dane', 'Mastiff', 'Collie Coin', 'Shepherd', 'Spaniel',
  'Terrier', 'Pomeranian', 'Maltese', 'Dalmatian', 'Border Collie'
]

const symbols = [
  'SCAT', 'MDOGE', 'PEPE', 'BONK', 'FLOKI',
  'BABYDOGE', 'SHIB2', 'SAFEMOON', 'ELONGATE', 'HOGE',
  'KISHU', 'AKITA', 'SAFEMARS', 'FOX', 'PIT',
  'HOKK', 'CORGI', 'SAMO', 'HUSKY', 'DACH',
  'PUG', 'BEAGLE', 'BULL', 'CHIHUA', 'POODLE',
  'LAB', 'GOLDEN', 'ROTT', 'DOBER', 'BOXER',
  'DANE', 'MAST', 'COLLIE', 'SHEP', 'SPAN',
  'TERR', 'POM', 'MALT', 'DALM', 'BORDER'
]

function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min
}

function generateContractAddress(): string {
  const chars = '0123456789abcdef'
  let address = '0x'
  for (let i = 0; i < 40; i++) {
    address += chars[Math.floor(Math.random() * chars.length)]
  }
  return address
}

export function generateMockToken(category: TokenCategory, index?: number): Token {
  const tokenIndex = index !== undefined ? index % tokenNames.length : Math.floor(Math.random() * tokenNames.length)
  const now = Date.now()
  
  let ageMs: number
  if (category === 'new') {
    ageMs = randomBetween(0, 3600000) // 0-60 mins
  } else if (category === 'final-stretch') {
    ageMs = randomBetween(3600000, 43200000) // 1-12 hours
  } else {
    ageMs = randomBetween(43200000, 604800000) // 12 hours - 7 days
  }

  const price = randomBetween(0.000001, 1)
  const marketCap = randomBetween(10000, 10000000)
  const volume24h = randomBetween(5000, 1000000)
  const liquidity = randomBetween(1000, 500000)
  const holders = Math.floor(randomBetween(100, 10000))

  return {
    id: `${category}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    contractAddress: generateContractAddress(),
    name: tokenNames[tokenIndex],
    symbol: symbols[tokenIndex],
    price,
    priceChange24h: randomBetween(-50, 200),
    marketCap,
    volume24h,
    liquidity,
    transactions: Math.floor(randomBetween(50, 5000)),
    numBuys: Math.floor(randomBetween(20, 3000)),
    numSells: Math.floor(randomBetween(10, 2000)),
    holders,
    top10HoldersPercent: randomBetween(10, 60),
    devHoldingPercent: randomBetween(0, 30),
    snipersPercent: randomBetween(0, 25),
    insidersPercent: randomBetween(0, 20),
    bundlePercent: randomBetween(0, 15),
    proTradersPercent: randomBetween(0, 40),
    bondingCurveProgress: category === 'final-stretch' ? randomBetween(85, 99.9) : randomBetween(0, 100),
    category,
    createdAt: new Date(now - ageMs).toISOString(),
    logo: undefined
  }
}

export function generateMockTokens(count: number, category: TokenCategory): Token[] {
  return Array.from({ length: count }, (_, i) => generateMockToken(category, i))
}

export const initialMockData: Token[] = [
  ...generateMockTokens(20, 'new'),
  ...generateMockTokens(15, 'final-stretch'),
  ...generateMockTokens(25, 'migrated')
]
