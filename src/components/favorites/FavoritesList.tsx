import React, { useState } from 'react'
import { Vegetable } from '@/types'
import { Heart, Star, Leaf } from 'lucide-react'
import ChalkCard from '@/components/common/ChalkCard'
import { cn } from '@/lib/utils'
import FavoriteItem from './FavoriteItem'

interface FavoritesListProps {
  lovedVegetables: Vegetable[]
  wantToTryVegetables: Vegetable[]
  onRemoveLoved: (id: string) => void
  onRemoveWantToTry: (id: string) => void
  onViewDetail: (id: string) => void
}

type TabType = 'loved' | 'wantToTry'

export default function FavoritesList({
  lovedVegetables,
  wantToTryVegetables,
  onRemoveLoved,
  onRemoveWantToTry,
  onViewDetail,
}: FavoritesListProps) {
  const [activeTab, setActiveTab] = useState<TabType>('loved')

  const currentList = activeTab === 'loved' ? lovedVegetables : wantToTryVegetables
  const currentRemove = activeTab === 'loved' ? onRemoveLoved : onRemoveWantToTry

  return (
    <div className="w-full">
      <div className="relative mb-6">
        <div className="flex bg-emerald-950/50 rounded-lg p-1 border border-emerald-400/20">
          <button
            onClick={() => setActiveTab('loved')}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-md',
              'font-medium text-sm transition-all duration-300 ease-out',
              'relative z-10',
              activeTab === 'loved'
                ? 'text-rose-300'
                : 'text-emerald-300/60 hover:text-emerald-200'
            )}
          >
            <Heart
              className={cn(
                'w-4 h-4 transition-all duration-300',
                activeTab === 'loved' ? 'fill-current scale-110' : ''
              )}
            />
            爱吃
            <span className="text-xs opacity-70">({lovedVegetables.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('wantToTry')}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-md',
              'font-medium text-sm transition-all duration-300 ease-out',
              'relative z-10',
              activeTab === 'wantToTry'
                ? 'text-amber-300'
                : 'text-emerald-300/60 hover:text-emerald-200'
            )}
          >
            <Star
              className={cn(
                'w-4 h-4 transition-all duration-300',
                activeTab === 'wantToTry' ? 'fill-current scale-110' : ''
              )}
            />
            想试试
            <span className="text-xs opacity-70">({wantToTryVegetables.length})</span>
          </button>

          <div
            className={cn(
              'absolute top-1 bottom-1 w-1/2 rounded-md',
              'bg-emerald-900/80 border border-emerald-400/30',
              'shadow-inner shadow-emerald-900/50',
              'transition-all duration-300 ease-out',
              activeTab === 'loved' ? 'left-1' : 'left-[calc(50%-4px)]'
            )}
          />
        </div>
      </div>

      <div className="space-y-4">
        {currentList.length > 0 ? (
          <div
            className={cn(
              'space-y-4 transition-all duration-500',
              'animate-fadeIn'
            )}
          >
            {currentList.map((vegetable) => (
              <FavoriteItem
                key={vegetable.id}
                vegetable={vegetable}
                type={activeTab}
                onRemove={() => currentRemove(vegetable.id)}
                onClick={() => onViewDetail(vegetable.id)}
              />
            ))}
          </div>
        ) : (
          <ChalkCard hoverable={false} className="text-center py-12">
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-emerald-900/50 flex items-center justify-center">
                <Leaf className="w-8 h-8 text-emerald-400/60" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-emerald-200 mb-2">
                  {activeTab === 'loved' ? '还没有爱吃的蔬菜' : '还没有想试试的蔬菜'}
                </h3>
                <p className="text-emerald-300/70 text-sm">
                  {activeTab === 'loved'
                    ? '去浏览蔬菜，把你爱吃的加入收藏吧~'
                    : '看到感兴趣的蔬菜，点击收藏加入想试试列表~'}
                </p>
              </div>
            </div>
          </ChalkCard>
        )}
      </div>
    </div>
  )
}
