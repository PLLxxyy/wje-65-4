import React from 'react'
import { Vegetable, categoryNames, categoryColors, monthNames } from '@/types'
import { Heart, Star, Trash2 } from 'lucide-react'
import ChalkCard from '@/components/common/ChalkCard'
import { cn } from '@/lib/utils'

interface FavoriteItemProps {
  vegetable: Vegetable
  type: 'loved' | 'wantToTry'
  onRemove: () => void
  onClick: () => void
}

export default function FavoriteItem({
  vegetable,
  type,
  onRemove,
  onClick,
}: FavoriteItemProps) {
  const handleRemoveClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    onRemove()
  }

  return (
    <ChalkCard onClick={onClick} className="group">
      <div className="flex items-center gap-4">
        <div className="text-5xl flex-shrink-0">{vegetable.emoji}</div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-xl font-bold text-emerald-100 truncate">
              {vegetable.name}
            </h3>
            <span
              className={cn(
                'px-2 py-0.5 rounded text-xs font-medium text-white',
                categoryColors[vegetable.category]
              )}
            >
              {categoryNames[vegetable.category]}
            </span>
          </div>

          <div className="text-sm text-emerald-200/80 mb-2">
            <span className="text-emerald-300">应季：</span>
            {vegetable.seasonMonths.map((month) => monthNames[month - 1]).join('、')}
          </div>

          <div className="flex items-center gap-2">
            {type === 'loved' ? (
              <span className="flex items-center gap-1 text-xs text-rose-400">
                <Heart className="w-4 h-4 fill-current" />
                爱吃
              </span>
            ) : (
              <span className="flex items-center gap-1 text-xs text-amber-400">
                <Star className="w-4 h-4 fill-current" />
                想试试
              </span>
            )}
          </div>
        </div>

        <button
          onClick={handleRemoveClick}
          className={cn(
            'p-2 rounded-lg',
            'text-emerald-300/50 hover:text-rose-400',
            'hover:bg-rose-400/10',
            'transition-all duration-200',
            'opacity-0 group-hover:opacity-100',
            'focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-rose-400/50'
          )}
          aria-label="移除收藏"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </ChalkCard>
  )
}
