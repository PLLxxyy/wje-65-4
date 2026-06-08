import React from 'react'
import { Vegetable, RecentViewedItem } from '@/types'
import VegetableCard from '@/components/home/VegetableCard'
import { Clock, X } from 'lucide-react'

interface RecentViewedListProps {
  recentViewed: RecentViewedItem[]
  vegetables: Vegetable[]
  lovedIds: string[]
  wantToTryIds: string[]
  shoppingListIds: string[]
  onToggleLoved: (id: string) => void
  onToggleWantToTry: (id: string) => void
  onAddToShoppingList: (id: string) => void
  onViewDetail: (id: string) => void
  onClear: () => void
}

export default function RecentViewedList({
  recentViewed,
  vegetables,
  lovedIds,
  wantToTryIds,
  shoppingListIds,
  onToggleLoved,
  onToggleWantToTry,
  onAddToShoppingList,
  onViewDetail,
  onClear,
}: RecentViewedListProps) {
  if (recentViewed.length === 0) {
    return null
  }

  const recentVegetables = recentViewed
    .map((item) => ({
      ...item,
      vegetable: vegetables.find((v) => v.id === item.vegetableId),
    }))
    .filter((item) => item.vegetable !== undefined)
    .sort((a, b) => b.viewedAt - a.viewedAt)
    .map((item) => item.vegetable!)

  if (recentVegetables.length === 0) {
    return null
  }

  return (
    <div className="mb-10">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Clock className="w-6 h-6 text-yellow-300" />
          <h2
            className="text-2xl font-bold text-chalk font-display"
            style={{
              textShadow: '2px 2px 4px rgba(0,0,0,0.4)',
            }}
          >
            最近浏览
          </h2>
          <span className="text-chalk/60 text-sm">
            ({recentVegetables.length} 种)
          </span>
        </div>
        <button
          onClick={onClear}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-chalk/60 hover:text-chalk hover:bg-chalk/10 transition-all duration-200 text-sm"
        >
          <X className="w-4 h-4" />
          清空记录
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {recentVegetables.map((vegetable, index) => (
          <div
            key={vegetable.id}
            className="animate-fade-in"
            style={{
              animationDelay: `${index * 0.05}s`,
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

      <div className="mt-6 border-b border-chalk/20" />
    </div>
  )
}
