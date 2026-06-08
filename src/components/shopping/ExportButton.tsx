import React, { useState } from 'react'
import { cn } from '@/lib/utils'

interface ExportButtonProps {
  onClick: () => void
  disabled?: boolean
}

export default function ExportButton({ onClick, disabled = false }: ExportButtonProps) {
  const [isStamping, setIsStamping] = useState(false)

  const handleClick = () => {
    if (disabled || isStamping) return
    setIsStamping(true)
    onClick()
    setTimeout(() => setIsStamping(false), 600)
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      className={cn(
        'relative inline-flex items-center justify-center',
        'px-4 py-2 rounded-lg',
        'font-bold text-white text-lg',
        'transition-all duration-300',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        'overflow-hidden',
        isStamping && 'animate-stamp',
      )}
      style={{
        background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)',
        boxShadow: isStamping
          ? 'inset 0 4px 8px rgba(0,0,0,0.4), 0 0 0 4px rgba(220,38,38,0.3)'
          : '0 4px 12px rgba(220,38,38,0.4), inset 0 1px 0 rgba(255,255,255,0.2)',
        border: '3px solid #7f1d1d',
        textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
      }}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            repeating-linear-gradient(45deg, transparent, transparent 3px, rgba(255,255,255,0.1) 3px, rgba(255,255,255,0.1) 6px)
          `,
        }}
      />
      <span
        className={cn(
          'relative z-10 transition-transform duration-200',
          isStamping && 'scale-110',
        )}
      >
        导出清单
      </span>
      <style>{`
        @keyframes stamp {
          0% {
            transform: scale(1) rotate(0deg);
            opacity: 1;
          }
          30% {
            transform: scale(1.3) rotate(-5deg);
            opacity: 0.8;
          }
          50% {
            transform: scale(0.95) rotate(2deg);
            opacity: 1;
          }
          70% {
            transform: scale(1.05) rotate(-1deg);
          }
          100% {
            transform: scale(1) rotate(0deg);
          }
        }
        .animate-stamp {
          animation: stamp 0.6s cubic-bezier(0.36, 0, 0.66, -0.56);
        }
      `}</style>
    </button>
  )
}
