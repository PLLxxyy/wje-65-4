import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSeasonalVegetables } from '@/hooks/useSeasonalVegetables'
import { useFavorites } from '@/hooks/useFavorites'
import { useShoppingList } from '@/hooks/useShoppingList'
import { useRecentViewed } from '@/hooks/useRecentViewed'
import CategoryFilter from '@/components/browse/CategoryFilter'
import MonthSelector from '@/components/home/MonthSelector'
import RegionSelector from '@/components/home/RegionSelector'
import VegetableGrid from '@/components/browse/VegetableGrid'
import RecentViewedList from '@/components/browse/RecentViewedList'
import { Search } from 'lucide-react'
import { searchVegetables } from '@/utils/filterUtils'
import vegetables from '@/data/vegetables'

export default function Browse() {
  const navigate = useNavigate()
  const [searchKeyword, setSearchKeyword] = useState('')

  const {
    selectedRegion,
    selectedMonth,
    selectedCategory,
    seasonalVegetables,
    setSelectedRegion,
    setSelectedMonth,
    setSelectedCategory,
  } = useSeasonalVegetables()

  const { loved, wantToTry, toggleLoved, toggleWantToTry } = useFavorites()
  const { items, addItem } = useShoppingList()
  const { recentViewed, clearAll } = useRecentViewed()

  const shoppingListIds = useMemo(() => items.map(item => item.vegetableId), [items])

  const filteredVegetables = useMemo(() => {
    const afterSearch = searchKeyword
      ? searchVegetables(seasonalVegetables, searchKeyword)
      : seasonalVegetables
    return afterSearch
  }, [seasonalVegetables, searchKeyword])

  const handleViewDetail = (id: string) => {
    navigate(`/vegetable/${id}`)
  }

  return (
    <div className="min-h-screen py-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <h1
          className="text-4xl md:text-5xl font-bold text-chalk text-center mb-8 font-display"
          style={{
            textShadow: '3px 3px 6px rgba(0,0,0,0.5), 0 0 20px rgba(255,255,255,0.1)',
            letterSpacing: '0.1em',
          }}
        >
          蔬菜大全
        </h1>

        <div className="space-y-6 mb-8">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-chalk/60" />
            <input
              type="text"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              placeholder="搜索蔬菜名称..."
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-black/30 border-2 border-chalk/30 text-chalk placeholder:text-chalk/40 focus:outline-none focus:border-chalk/60 focus:bg-black/40 transition-all duration-300 text-lg"
              style={{
                textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
              }}
            />
          </div>

          <div className="space-y-4">
            <MonthSelector value={selectedMonth} onChange={setSelectedMonth} />
            <RegionSelector value={selectedRegion} onChange={setSelectedRegion} />
            <CategoryFilter value={selectedCategory} onChange={setSelectedCategory} />
          </div>

          <div className="text-center">
            <p
              className="inline-block px-6 py-2 rounded-full bg-chalk/10 border border-chalk/30 text-chalk/80 font-display text-lg"
              style={{
                textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
              }}
            >
              共找到 <span className="text-yellow-300 font-bold">{filteredVegetables.length}</span> 种蔬菜
            </p>
          </div>
        </div>

        <RecentViewedList
          recentViewed={recentViewed}
          vegetables={vegetables}
          lovedIds={loved}
          wantToTryIds={wantToTry}
          shoppingListIds={shoppingListIds}
          onToggleLoved={toggleLoved}
          onToggleWantToTry={toggleWantToTry}
          onAddToShoppingList={addItem}
          onViewDetail={handleViewDetail}
          onClear={clearAll}
        />

        <VegetableGrid
          vegetables={filteredVegetables}
          lovedIds={loved}
          wantToTryIds={wantToTry}
          shoppingListIds={shoppingListIds}
          onToggleLoved={toggleLoved}
          onToggleWantToTry={toggleWantToTry}
          onAddToShoppingList={addItem}
          onViewDetail={handleViewDetail}
        />
      </div>
    </div>
  )
}
