import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, Leaf, Heart, ShoppingCart, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { path: '/', label: '首页', icon: Home },
  { path: '/browse', label: '蔬菜大全', icon: Leaf },
  { path: '/favorites', label: '我的收藏', icon: Heart },
  { path: '/shopping', label: '买菜清单', icon: ShoppingCart },
]

export default function Header() {
  const location = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const isActive = (path: string) => location.pathname === path

  return (
    <header className="fixed top-0 left-0 right-0 z-50 wood-frame">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-3xl">🥬</span>
          <h1 className="chalk-text text-2xl md:text-3xl text-shadow-chalk">
            应季蔬菜指南
          </h1>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 chalk-text text-lg',
                  isActive(item.path)
                    ? 'bg-white/20 border-2 border-white/40'
                    : 'hover:bg-white/10 border-2 border-transparent'
                )}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        <button
          className="md:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMenuOpen && (
        <nav className="md:hidden mt-4 pb-2">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 chalk-text text-lg',
                    isActive(item.path)
                      ? 'bg-white/20 border-2 border-white/40'
                      : 'hover:bg-white/10 border-2 border-transparent'
                  )}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </div>
        </nav>
      )}
    </header>
  )
}
