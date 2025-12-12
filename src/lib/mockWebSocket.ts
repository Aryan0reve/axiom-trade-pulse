import { PriceUpdate } from '@/features/tokens/types'

type MessageHandler = (update: PriceUpdate) => void

export class MockWebSocket {
  private interval: NodeJS.Timeout | null = null
  private tokenIds: string[] = []
  private connected: boolean = false

  constructor(tokenIds: string[]) {
    this.tokenIds = tokenIds
  }

  connect(onMessage: MessageHandler): void {
    if (this.connected) return
    
    this.connected = true
    
    // Simulate real-time price updates every 2-5 seconds
    this.interval = setInterval(() => {
      if (this.tokenIds.length === 0) return

      // Update 1-4 random tokens
      const numUpdates = Math.floor(Math.random() * 4) + 1
      
      for (let i = 0; i < numUpdates; i++) {
        const randomIndex = Math.floor(Math.random() * this.tokenIds.length)
        const tokenId = this.tokenIds[randomIndex]
        
        // Generate realistic price change (-10% to +15%)
        const priceChange = (Math.random() - 0.4) * 25
        
        const update: PriceUpdate = {
          tokenId,
          price: 0, // Will be calculated in reducer based on previous price
          priceChange,
          timestamp: Date.now()
        }
        
        onMessage(update)
      }
    }, this.randomBetween(2000, 5000))
  }

  updateTokenIds(tokenIds: string[]): void {
    this.tokenIds = tokenIds
  }

  disconnect(): void {
    if (this.interval) {
      clearInterval(this.interval)
      this.interval = null
    }
    this.connected = false
  }

  private randomBetween(min: number, max: number): number {
    return Math.random() * (max - min) + min
  }
}
