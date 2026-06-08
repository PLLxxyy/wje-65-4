import React, { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import useFavorites from '@/hooks/useFavorites'
import useShoppingList from '@/hooks/useShoppingList'
import useRecentViewed from '@/hooks/useRecentViewed'
import VegetableDetail from '@/components/detail/VegetableDetail'
import VegetableCard from '@/components/home/VegetableCard'
import vegetables from '@/data/vegetables'
import { getVegetableById, filterByCategory } from '@/utils/filterUtils'
import { AlertCircle } from 'lucide-react'
import ChalkButton from '@/components/common/ChalkButton'

export default function Detail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { toggleLoved, toggleWantToTry, isLoved, isWantToTry } = useFavorites()
  const { addItem, isInList } = useShoppingList()
  const { addViewed } = useRecentViewed()

  const vegetable = id ? getVegetableById(vegetables, id) : undefined

  useEffect(() => {
    if (vegetable) {
      addViewed(vegetable.id)
    }
  }, [vegetable, addViewed])

  if (!vegetable) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8">
        <div className="text-center space-y-6">
          <div className="w-24 h-24 mx-auto bg-red-500/20 rounded-full flex items-center justify-center">
            <AlertCircle className="w-12 h-12 text-red-400" />
          </div>
          <h1 className="text-4xl font-bold text-yellow-200" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.4)' }}>
            404
          </h1>
          <p className="text-xl text-emerald-100" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>
            未找到该蔬菜
          </p>
          <p className="text-emerald-200/70">
            您访问的蔬菜不存在或已被移除
          </p>
          <div className="pt-4">
            <ChalkButton onClick={() => navigate('/')}>
              返回首页
            </ChalkButton>
          </div>
        </div>
      </div>
    )
  }

  const relatedVegetables = filterByCategory(vegetables, vegetable.category)
    .filter(v => v.id !== vegetable.id)
    .slice(0, 4)

  return (
    <div className="min-h-screen">
      <VegetableDetail
        vegetable={vegetable}
        isLoved={isLoved(vegetable.id)}
        isWantToTry={isWantToTry(vegetable.id)}
        isInShoppingList={isInList(vegetable.id)}
        onToggleLoved={() => toggleLoved(vegetable.id)}
        onToggleWantToTry={() => toggleWantToTry(vegetable.id)}
        onAddToShoppingList={() => addItem(vegetable.id)}
        onBack={() => navigate(-1)}
      />

      {relatedVegetables.length > 0 && (
        <div className="px-4 md:px-8 pb-12">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-yellow-200 mb-6" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.4)' }}>
              同类推荐
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedVegetables.map(v => (
                <VegetableCard
                  key={v.id}
                  vegetable={v}
                  isLoved={isLoved(v.id)}
                  isWantToTry={isWantToTry(v.id)}
                  isInShoppingList={isInList(v.id)}
                  onToggleLoved={() => toggleLoved(v.id)}
                  onToggleWantToTry={() => toggleWantToTry(v.id)}
                  onAddToShoppingList={() => addItem(v.id)}
                  onClick={() => navigate(`/detail/${v.id}`)}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
