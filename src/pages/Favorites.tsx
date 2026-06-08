import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useFavorites } from '@/hooks/useFavorites'
import { useShoppingList } from '@/hooks/useShoppingList'
import FavoritesList from '@/components/favorites/FavoritesList'
import ChalkButton from '@/components/common/ChalkButton'
import vegetables from '@/data/vegetables'
import { getVegetableById } from '@/utils/filterUtils'
import { ShoppingCart, Heart, Star } from 'lucide-react'

export default function Favorites() {
  const navigate = useNavigate()
  const { loved, wantToTry, removeFromLoved, removeFromWantToTry } = useFavorites()
  const { addFromVegetableIds } = useShoppingList()

  const lovedVegetables = loved
    .map(id => getVegetableById(vegetables, id))
    .filter(Boolean)
  const wantToTryVegetables = wantToTry
    .map(id => getVegetableById(vegetables, id))
    .filter(Boolean)

  const handleAddAllToShoppingList = () => {
    const allIds = [...loved, ...wantToTry]
    if (allIds.length > 0) {
      addFromVegetableIds(allIds)
    }
  }

  const handleViewDetail = (id: string) => {
    navigate(`/vegetable/${id}`)
  }

  const hasItems = loved.length > 0 || wantToTry.length > 0

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-950 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-emerald-100 mb-4 tracking-wider">
            我的收藏
          </h1>
          <div className="flex items-center justify-center gap-6 text-emerald-300">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-rose-400 fill-current" />
              <span className="text-lg">爱吃：{loved.length}</span>
            </div>
            <div className="w-px h-6 bg-emerald-500/30" />
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-400 fill-current" />
              <span className="text-lg">想试试：{wantToTry.length}</span>
            </div>
          </div>
        </div>

        {hasItems && (
          <div className="mb-6 flex justify-center">
            <ChalkButton
              onClick={handleAddAllToShoppingList}
              variant="success"
              size="lg"
              className="gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              全部添加到购物清单
            </ChalkButton>
          </div>
        )}

        <FavoritesList
          lovedVegetables={lovedVegetables}
          wantToTryVegetables={wantToTryVegetables}
          onRemoveLoved={removeFromLoved}
          onRemoveWantToTry={removeFromWantToTry}
          onViewDetail={handleViewDetail}
        />
      </div>
    </div>
  )
}
