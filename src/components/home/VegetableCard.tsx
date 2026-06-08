import React from 'react'
import { Vegetable, categoryNames, categoryColors } from '@/types'
import { getMonthRangeText } from '@/utils/dateUtils'
import { Heart, Star, ShoppingCart, Eye } from 'lucide-react'
import ChalkCard from '@/components/common/ChalkCard'
import ChalkButton from '@/components/common/ChalkButton'
import { cn } from '@/lib/utils'

interface VegetableCardProps {
  vegetable: Vegetable
  isLoved: boolean
  isWantToTry: boolean
  isInShoppingList: boolean
  onToggleLoved: () => void
  onToggleWantToTry: () => void
  onAddToShoppingList: () => void
  onClick: () => void
}

export default function VegetableCard({
  vegetable,
  isLoved,
  isWantToTry,
  isInShoppingList,
  onToggleLoved,
  onToggleWantToTry,
  onAddToShoppingList,
  onClick,
}: VegetableCardProps) {
  return (
    <ChalkCard className="flex flex-col h-full" onClick={onClick}>
      <div className="flex justify-end gap-1 mb-2">
        <button
          onClick={(e) => {
            e.stopPropagation()
            onClick()
          }}
          className={cn(
            'p-1.5 rounded-full transition-all duration-200',
            'text-white/60 hover:text-white hover:bg-white/10',
            'hover:scale-110 active:scale-95'
          )}
          title="查看详情"
        >
          <Eye className="w-4 h-4" />
        </button>
      </div>

      <div className="text-6xl text-center mb-4 select-none">
        {vegetable.emoji}
      </div>

      <h3
        className="text-xl font-bold text-white text-center mb-2"
        style={{
          textShadow: '1px 1px 2px rgba(0,0,0,0.5), 0 0 8px rgba(255,255,255,0.1)',
        }}
      >
        {vegetable.name}
      </h3>

      <div className="flex justify-center mb-3">
        <span
          className={cn(
            'px-3 py-1 rounded-full text-xs font-bold text-white',
            categoryColors[vegetable.category]
          )}
          style={{
            textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
          }}
        >
          {categoryNames[vegetable.category]}
        </span>
      </div>

      <p
        className="text-sm text-yellow-200/80 text-center mb-4"
        style={{
          textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
        }}
      >
        应季: {getMonthRangeText(vegetable.seasonMonths)}
      </p>

      <div className="flex justify-center gap-2 mb-4">
        <button
          onClick={(e) => {
            e.stopPropagation()
            onToggleLoved()
          }}
          className={cn(
            'p-2 rounded-full transition-all duration-200',
            'hover:scale-110 active:scale-95',
            isLoved
              ? 'text-red-400 bg-red-400/20'
              : 'text-white/60 hover:text-red-300 hover:bg-white/10'
          )}
          title={isLoved ? '取消爱吃' : '标记为爱吃'}
        >
          <Heart className="w-5 h-5" fill={isLoved ? 'currentColor' : 'none'} />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation()
            onToggleWantToTry()
          }}
          className={cn(
            'p-2 rounded-full transition-all duration-200',
            'hover:scale-110 active:scale-95',
            isWantToTry
              ? 'text-yellow-400 bg-yellow-400/20'
              : 'text-white/60 hover:text-yellow-300 hover:bg-white/10'
          )}
          title={isWantToTry ? '取消想试试' : '标记为想试试'}
        >
          <Star className="w-5 h-5" fill={isWantToTry ? 'currentColor' : 'none'} />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation()
            onAddToShoppingList()
          }}
          className={cn(
            'p-2 rounded-full transition-all duration-200',
            'hover:scale-110 active:scale-95',
            isInShoppingList
              ? 'text-green-400 bg-green-400/20'
              : 'text-white/60 hover:text-green-300 hover:bg-white/10'
          )}
          title={isInShoppingList ? '已在购物清单' : '添加到购物清单'}
        >
          <ShoppingCart className="w-5 h-5" />
        </button>
      </div>

      <div className="mt-auto">
        <ChalkButton
          size="sm"
          variant={isInShoppingList ? 'success' : 'secondary'}
          className="w-full"
          onClick={() => onAddToShoppingList()}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          {isInShoppingList ? '已在清单' : '加入购物清单'}
        </ChalkButton>
      </div>
    </ChalkCard>
  )
}
