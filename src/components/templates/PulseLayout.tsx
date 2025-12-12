'use client'

import { memo, useEffect, useState } from 'react'
import { TokenColumn } from './TokenColumn'
import { FilterPanel } from '@/components/organisms/FilterPanel'
import { useRealtimeTokens } from '@/features/tokens/hooks/useRealtimeTokens'
import { ErrorBoundary } from '@/components/ErrorBoundary'

export const PulseLayout = memo(function PulseLayout() {
  const [mounted, setMounted] = useState(false)
  
  useRealtimeTokens()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container flex h-16 items-center justify-between py-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold">A</span>
                </div>
                <h1 className="text-2xl font-bold">Axiom Trade</h1>
              </div>
              <span className="text-muted-foreground hidden sm:inline">•</span>
              <span className="text-muted-foreground hidden sm:inline">Pulse</span>
            </div>
            <FilterPanel />
          </div>
        </header>
        <main className="container py-6">
          <div className="flex items-center justify-center h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading tokens...</p>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold">A</span>
              </div>
              <h1 className="text-2xl font-bold">Axiom Trade</h1>
            </div>
            <span className="text-muted-foreground hidden sm:inline">•</span>
            <span className="text-muted-foreground hidden sm:inline">Pulse</span>
          </div>
          <FilterPanel />
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-6">
        <ErrorBoundary>
          {/* Desktop: 3 Columns */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-4 h-[calc(100vh-8rem)]">
            <TokenColumn
              category="new"
              title="New Pairs"
              description="Recently launched tokens"
            />
            <TokenColumn
              category="final-stretch"
              title="Final Stretch"
              description="Close to migration"
            />
            <TokenColumn
              category="migrated"
              title="Migrated"
              description="Successfully migrated tokens"
            />
          </div>

          {/* Tablet: 2 Columns */}
          <div className="hidden md:grid lg:hidden md:grid-cols-2 gap-4">
            <TokenColumn
              category="new"
              title="New Pairs"
              description="Recently launched tokens"
            />
            <TokenColumn
              category="final-stretch"
              title="Final Stretch"
              description="Close to migration"
            />
            <div className="md:col-span-2">
              <TokenColumn
                category="migrated"
                title="Migrated"
                description="Successfully migrated tokens"
              />
            </div>
          </div>

          {/* Mobile: 1 Column (Stacked) */}
          <div className="md:hidden space-y-4">
            <TokenColumn
              category="new"
              title="New Pairs"
              description="Recently launched tokens"
            />
            <TokenColumn
              category="final-stretch"
              title="Final Stretch"
              description="Close to migration"
            />
            <TokenColumn
              category="migrated"
              title="Migrated"
              description="Successfully migrated tokens"
            />
          </div>
        </ErrorBoundary>
      </main>
    </div>
  )
})
