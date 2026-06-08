import React from 'react'
import { VegetableCategory, categoryNames, categoryColors } from '@/types'
import { Leaf, Carrot, Apple, CircleDot, LayoutGrid } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CategoryFilterProps {
  value: VegetableCategory | 'all'
  onChange: (category: VegetableCategory | 'all') => void
}

const categoryIcons: Record<VegetableCategory | 'all', React.ReactNode> = {
  all: <LayoutGrid size={18} />,
  leaf: <Leaf size={18} />,
  root: <Carrot size={18} />,
  fruit: <Apple size={18} />,
  mushroom: <CircleDot size={18} />,
}

const categoryTextColors: Record<VegetableCategory | 'all', string> = {
  all: 'text-chalk',
  leaf: 'text-veggie-leaf',
  root: 'text-amber-600',
  fruit: 'text-veggie-pumpkin',
  mushroom: 'text-veggie-mushroom',
}

const categoryBorderColors: Record<VegetableCategory | 'all', string> = {
  all: 'border-chalk',
  leaf: 'border-veggie-leaf',
  root: 'border-amber-600',
  fruit: 'border-veggie-pumpkin',
  mushroom: 'border-veggie-mushroom',
}

const categoryBgColors: Record<VegetableCategory | 'all', string> = {
  all: 'bg-chalk/10',
  leaf: 'bg-veggie-leaf/20',
  root: 'bg-amber-600/20',
  fruit: 'bg-veggie-pumpkin/20',
  mushroom: 'bg-veggie-mushroom/20',
}

const categories: (VegetableCategory | 'all')[] = ['all', 'leaf', 'root', 'fruit', 'mushroom']

export default function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  return (
    <div className="w-full">
      <h3
        className="font-display text-xl text-chalk mb-3"
        style={{
          textShadow: '2px 2px 4px rgba(0,0,0,0.4), 0 0 10px rgba(255,255,255,0.1)',
        }}
      >
        蔬菜分类
      </h3>
      <div className="overflow-x-auto scrollbar-hide -mx-4 px-4">
        <div className="flex gap-3 min-w-max pb-2">
          {categories.map((category) => {
            const isActive = value === category
            return (
              <button
                key={category}
                onClick={() => onChange(category)}
                className={cn(
                  'relative flex items-center gap-2 px-4 py-2 rounded-lg',
                  'font-display text-base tracking-wide',
                  'border-2 transition-all duration-300 ease-out',
                  'hover:-translate-y-1 hover:shadow-lg',
                  'active:translate-y-0 active:scale-95',
                  categoryTextColors[category],
                  categoryBorderColors[category],
                  isActive && [categoryBgColors[category], 'scale-110', 'shadow-xl'],
                  !isActive && 'bg-transparent hover:bg-white/5'
                )}
                style={{
                  borderStyle: 'solid',
                  boxShadow: isActive
                    ? '3px 3px 0 rgba(0,0,0,0.2), inset 0 0 15px rgba(255,255,255,0.1)'
                    : '2px 2px 0 rgba(0,0,0,0.15), inset 0 0 8px rgba(255,255,255,0.05)',
                  textShadow: '1px 1px 2px rgba(0,0,0,0.3), 0 0 6px rgba(255,255,255,0.15)',
                }}
              >
                <span className={cn('transition-transform duration-300', isActive && 'scale-110')}>
                  {categoryIcons[category]}
                </span>
                <span className="whitespace-nowrap">{categoryNames[category]}</span>
                {isActive && (
                  <span
                    className="absolute inset-0 rounded-lg pointer-events-none"
                    style={{
                      background: 'radial-gradient(circle at center, rgba(255,255,255,0.08) 0%, transparent 70%)',
                    }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
