import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSeasonalVegetables } from '@/hooks/useSeasonalVegetables';
import useFavorites from '@/hooks/useFavorites';
import useShoppingList from '@/hooks/useShoppingList';
import { useSolarTerm } from '@/hooks/useSolarTerm';
import RegionSelector from '@/components/home/RegionSelector';
import MonthSelector from '@/components/home/MonthSelector';
import VegetableGrid from '@/components/browse/VegetableGrid';
import SolarTermTip from '@/components/home/SolarTermTip';
import ChalkButton from '@/components/common/ChalkButton';
import { Leaf, Heart, ShoppingCart, ChevronRight } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const { seasonalVegetables, selectedRegion, selectedMonth, setSelectedRegion, setSelectedMonth } = useSeasonalVegetables();
  const { loved, wantToTry, toggleLoved, toggleWantToTry, isLoved, isWantToTry } = useFavorites();
  const { items, addItem, removeItem, isInList, getItemQuantity } = useShoppingList();
  const { currentTerm, currentTips } = useSolarTerm();

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-green-50">
      <section className="py-16 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block animate-bounce mb-4">
            <span className="text-6xl">🥬</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-green-800 mb-4">
            今日当季蔬菜
          </h1>
          <p className="text-xl text-green-600 mb-8">
            应季而食，健康生活
          </p>
        </div>
      </section>

      <section className="px-6 mb-8">
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-4">
          <RegionSelector value={selectedRegion} onChange={setSelectedRegion} />
          <MonthSelector value={selectedMonth} onChange={setSelectedMonth} />
        </div>
      </section>

      {currentTerm && (
        <section className="px-6 mb-8">
          <div className="max-w-4xl mx-auto">
            <SolarTermTip
              termName={currentTerm.name}
              termDate={currentTerm.date}
              tips={currentTips}
              vegetables={currentTerm.vegetables}
            />
          </div>
        </section>
      )}

      <section className="px-6 mb-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-green-800 mb-6">
            当季蔬菜
          </h2>
          <VegetableGrid
            vegetables={seasonalVegetables}
            lovedIds={loved}
            wantToTryIds={wantToTry}
            shoppingListIds={items.map(item => item.vegetableId)}
            onToggleLoved={toggleLoved}
            onToggleWantToTry={toggleWantToTry}
            onAddToShoppingList={addItem}
            onViewDetail={(id) => navigate(`/vegetable/${id}`)}
          />
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-green-800 mb-6 text-center">
            快捷入口
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ChalkButton
              onClick={() => navigate('/browse')}
              className="flex items-center justify-between p-6"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-green-600" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-lg">蔬菜大全</div>
                  <div className="text-sm opacity-80">浏览所有蔬菜</div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5" />
            </ChalkButton>

            <ChalkButton
              onClick={() => navigate('/favorites')}
              className="flex items-center justify-between p-6"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-red-500" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-lg">我的收藏</div>
                  <div className="text-sm opacity-80">查看收藏的蔬菜</div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5" />
            </ChalkButton>

            <ChalkButton
              onClick={() => navigate('/shopping')}
              className="flex items-center justify-between p-6"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <ShoppingCart className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-lg">买菜清单</div>
                  <div className="text-sm opacity-80">管理购物清单</div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5" />
            </ChalkButton>
          </div>
        </div>
      </section>
    </div>
  );
}
