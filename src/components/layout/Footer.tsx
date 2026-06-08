import React from 'react'
import { formatDate, getCurrentDate } from '@/utils/dateUtils'

export default function Footer() {
  const currentDate = getCurrentDate()
  const formattedDate = formatDate(currentDate)
  const currentYear = currentDate.getFullYear()

  return (
    <footer className="relative mt-auto">
      <div className="wood-frame">
        <div className="bg-emerald-950/90 backdrop-blur-sm rounded-lg p-8 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }} />
          
          <div className="relative z-10 space-y-4">
            <div className="flex justify-center items-center gap-3 text-2xl">
              <span className="animate-float-slow">🥬</span>
              <span className="animate-float-fast">🥕</span>
              <span className="animate-float-slow">🍅</span>
              <span className="animate-float-fast">🥒</span>
              <span className="animate-float-slow">🌽</span>
            </div>

            <h2 className="chalk-text text-3xl text-shadow-chalk">
              吃应季，更健康
            </h2>

            <div className="chalk-dashed w-48 mx-auto" />

            <p className="chalk-text text-lg opacity-90">
              © {currentYear} 应季蔬菜指南 版权所有
            </p>

            <p className="chalk-text text-base opacity-75">
              📅 {formattedDate}
            </p>

            <div className="flex justify-center items-center gap-3 text-xl pt-2">
              <span className="animate-float-fast">🥦</span>
              <span className="animate-float-slow">🍆</span>
              <span className="animate-float-fast">🌶️</span>
              <span className="animate-float-slow">🥔</span>
              <span className="animate-float-fast">🧅</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
