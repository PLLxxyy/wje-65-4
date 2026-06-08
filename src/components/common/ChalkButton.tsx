import React from 'react'
import { cn } from '@/lib/utils'

interface ChalkButtonProps {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'danger' | 'success'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}

const variantStyles = {
  primary: 'text-white border-white hover:bg-white/10',
  secondary: 'text-yellow-300 border-yellow-300 hover:bg-yellow-300/10',
  danger: 'text-red-400 border-red-400 hover:bg-red-400/10',
  success: 'text-green-400 border-green-400 hover:bg-green-400/10',
}

const sizeStyles = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-base',
  lg: 'px-7 py-3.5 text-lg',
}

export default function ChalkButton({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className,
  disabled = false,
  type = 'button',
}: ChalkButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'relative inline-flex items-center justify-center font-bold tracking-wide',
        'bg-transparent border-2 rounded-lg',
        'transition-all duration-200 ease-out',
        'hover:-translate-y-0.5 hover:shadow-lg hover:shadow-current/20',
        'active:translate-y-0 active:scale-95 active:shadow-none',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none disabled:active:scale-100',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      style={{
        borderStyle: 'solid',
        boxShadow: '2px 2px 0 rgba(255,255,255,0.1), inset 0 0 8px rgba(255,255,255,0.05)',
      }}
    >
      <span
        className="relative"
        style={{
          textShadow: '1px 1px 2px rgba(0,0,0,0.3), 0 0 8px rgba(255,255,255,0.1)',
        }}
      >
        {children}
      </span>
    </button>
  )
}
