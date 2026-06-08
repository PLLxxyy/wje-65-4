import React from 'react'
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react'
import { monthNames } from '@/types'
import { cn } from '@/lib/utils'

interface MonthSelectorProps {
  value: number
  onChange: (month: number) => void
}

export default function MonthSelector({ value, onChange }: MonthSelectorProps) {
  const handlePrev = () => {
    onChange(value === 1 ? 12 : value - 1)
  }

  const handleNext = () => {
    onChange(value === 12 ? 1 : value + 1)
  }

  return (
    <div
      className="relative rounded-xl p-6"
      style={{
        backgroundImage: `
          linear-gradient(135deg, rgba(139, 90, 43, 0.9) 0%, rgba(101, 67, 33, 0.95) 50%, rgba(139, 90, 43, 0.9) 100%),
          url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='wood'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.04' numOctaves='5' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.3 0 0 0 0 0.2 0 0 0 0 0.1 0 0 0 0.8 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23wood)'/%3E%3C/svg%3E")
        `,
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), inset 0 2px 4px rgba(255, 255, 255, 0.1)',
      }}
    >
      <div className="absolute inset-0 rounded-xl pointer-events-none opacity-30" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cline x1='0' y1='20' x2='100' y2='20' stroke='%23000' stroke-width='0.5' opacity='0.2'/%3E%3Cline x1='0' y1='40' x2='100' y2='40' stroke='%23000' stroke-width='0.5' opacity='0.2'/%3E%3Cline x1='0' y1='60' x2='100' y2='60' stroke='%23000' stroke-width='0.5' opacity='0.2'/%3E%3Cline x1='0' y1='80' x2='100' y2='80' stroke='%23000' stroke-width='0.5' opacity='0.2'/%3E%3C/svg%3E")`,
      }} />

      <div className="relative flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <Calendar className="w-6 h-6 text-yellow-200" style={{ filter: 'drop-shadow(1px 1px 2px rgba(0,0,0,0.5))' }} />
          <h2
            className="text-2xl font-bold text-white"
            style={{
              fontFamily: '"Caveat", "Comic Sans MS", cursive',
              textShadow: '2px 2px 4px rgba(0,0,0,0.6), 0 0 10px rgba(255,255,200,0.3)',
              letterSpacing: '0.05em',
            }}
          >
            选择月份
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            className="p-2 rounded-lg text-white/80 hover:text-white transition-all duration-200 hover:bg-white/10 active:scale-95"
            aria-label="上个月"
          >
            <ChevronLeft className="w-6 h-6" style={{ filter: 'drop-shadow(1px 1px 2px rgba(0,0,0,0.5))' }} />
          </button>

          <span
            className="min-w-24 text-center text-xl font-bold text-yellow-200"
            style={{
              fontFamily: '"Caveat", "Comic Sans MS", cursive',
              textShadow: '2px 2px 4px rgba(0,0,0,0.6)',
            }}
          >
            {monthNames[value - 1]}
          </span>

          <button
            onClick={handleNext}
            className="p-2 rounded-lg text-white/80 hover:text-white transition-all duration-200 hover:bg-white/10 active:scale-95"
            aria-label="下个月"
          >
            <ChevronRight className="w-6 h-6" style={{ filter: 'drop-shadow(1px 1px 2px rgba(0,0,0,0.5))' }} />
          </button>
        </div>
      </div>

      <div className="relative grid grid-cols-6 gap-3">
        {monthNames.map((name, index) => {
          const month = index + 1
          const isSelected = value === month

          return (
            <button
              key={month}
              onClick={() => onChange(month)}
              className={cn(
                'relative py-3 px-2 rounded-lg font-bold text-sm transition-all duration-300 ease-out',
                'border-2',
                isSelected
                  ? 'bg-yellow-400/90 border-yellow-300 text-amber-900 scale-105 shadow-lg shadow-yellow-500/40'
                  : 'bg-white/10 border-white/40 text-white/90 hover:bg-white/20 hover:border-white/60 hover:scale-102 hover:-translate-y-0.5'
              )}
              style={{
                textShadow: isSelected
                  ? '1px 1px 2px rgba(255,255,255,0.5)'
                  : '1px 1px 3px rgba(0,0,0,0.5), 0 0 6px rgba(255,255,255,0.1)',
                boxShadow: isSelected
                  ? '0 4px 15px rgba(250, 204, 21, 0.4), inset 0 1px 2px rgba(255,255,255,0.3)'
                  : '2px 2px 0 rgba(0,0,0,0.2), inset 0 0 8px rgba(255,255,255,0.05)',
                fontFamily: '"Caveat", "Comic Sans MS", cursive',
                fontSize: '1.1rem',
              }}
            >
              {isSelected && (
                <span
                  className="absolute inset-0 rounded-lg pointer-events-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='chalk'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 0.6 0 0 0 0.15 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23chalk)'/%3E%3C/svg%3E")`,
                    opacity: 0.3,
                    mixBlendMode: 'overlay',
                  }}
                />
              )}
              <span className="relative z-10">{name}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
