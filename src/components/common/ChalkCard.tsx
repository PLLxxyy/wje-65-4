import React from 'react'
import { cn } from '@/lib/utils'

interface ChalkCardProps {
  children: React.ReactNode
  className?: string
  hoverable?: boolean
  onClick?: () => void
  as?: 'div' | 'article' | 'section'
}

export default function ChalkCard({
  children,
  className,
  hoverable = true,
  onClick,
  as: Component = 'div',
}: ChalkCardProps) {
  return (
    <Component
      className={cn(
        'relative rounded-lg p-6',
        'bg-emerald-950/70 backdrop-blur-sm',
        'border-2 border-emerald-400/30',
        'shadow-lg shadow-emerald-900/50',
        hoverable && [
          'transition-all duration-300 ease-out',
          'hover:-translate-y-1 hover:shadow-xl',
          'hover:border-emerald-300/60 hover:bg-emerald-950/80',
          'active:translate-y-0 active:shadow-md',
        ],
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onClick()
        }
      } : undefined}
    >
      <div className="absolute inset-0 rounded-lg opacity-10 pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
      }} />
      {children}
    </Component>
  )
}
