import React from 'react'
import { Vegetable } from '@/types'
import VegetableCard from '@/components/home/VegetableCard'
import { SearchX } from 'lucide-react'

interface VegetableGridProps {
  vegetables: Vegetable[]
  lovedIds: string[]
  wantToTryIds: string[]
  shoppingListIds: string[]
  onToggleLoved: (id: string) => void
  onToggleWantToTry: (id: string) => void
  onAddToShoppingList: (id: string) => void
  onViewDetail: (id: string) => void
  loading?: boolean
}

export default function VegetableGrid({
  vegetables,
  lovedIds,
  wantToTryIds,
  shoppingListIds,
  onToggleLoved,
  onToggleWantToTry,
  onAddToShoppingList,
  onViewDetail,
  loading = false,
}: VegetableGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, index) => (
          <div
            key={index}
            className="chalk-card h-80 animate-pulse opacity-50"
          />
        ))}
      </div>
    )
  }

  if (vegetables.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="text-8xl mb-6 animate-float-slow">🥬</div>
        <SearchX className="w-16 h-16 text-chalk/40 mb-4" />
        <h3 className="text-2xl font-bold text-chalk mb-2 font-display">
          没有找到蔬菜
        </h3>
        <p className="text-chalk/60 max-w-md">
          试试更换筛选条件，或者换个季节看看~
        </p>
        <div className="flex gap-2 mt-6 text-4xl">
          <span className="animate-float" style={{ animationDelay: '0s' }}>🥕</span>
          <span className="animate-float" style={{ animationDelay: '0.2s' }}>🍅</span>
          <span className="animate-float" style={{ animationDelay: '0.4s' }}>🥒</span>
          <span className="animate-float" style={{ animationDelay: '0.6s' }}>🍆</span>
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {vegetables.map((vegetable, index) => (
        <div
          key={vegetable.id}
          className="animate-fade-in"
          style={{
            animationDelay: `${index * 0.08}s`,
            animationFillMode: 'both',
          }}
        >
          <VegetableCard
            vegetable={vegetable}
            isLoved={lovedIds.includes(vegetable.id)}
            isWantToTry={wantToTryIds.includes(vegetable.id)}
            isInShoppingList={shoppingListIds.includes(vegetable.id)}
            onToggleLoved={() => onToggleLoved(vegetable.id)}
            onToggleWantToTry={() => onToggleWantToTry(vegetable.id)}
            onAddToShoppingList={() => onAddToShoppingList(vegetable.id)}
            onClick={() => onViewDetail(vegetable.id)}
          />
        </div>
      ))}
    </div>
  )
}
