import React, { useState } from 'react'
import { useShoppingList } from '@/hooks/useShoppingList'
import { useSeasonalVegetables } from '@/hooks/useSeasonalVegetables'
import { useFavorites } from '@/hooks/useFavorites'
import ShoppingList from '@/components/shopping/ShoppingList'
import VegetableCard from '@/components/home/VegetableCard'
import vegetables from '@/data/vegetables'
import { getVegetableById } from '@/utils/filterUtils'
import { exportAsImage, generateShareText, copyToClipboard } from '@/utils/exportUtils'
import { Info, Plus } from 'lucide-react'
import ChalkButton from '@/components/common/ChalkButton'

export default function Shopping() {
  const [showQuickAdd, setShowQuickAdd] = useState(true)
  const [selectedVegetableId, setSelectedVegetableId] = useState<string | null>(null)

  const {
    items,
    addItem,
    removeItem,
    updateQuantity,
    toggleChecked,
    isInList,
    clearList,
    clearChecked,
  } = useShoppingList()

  const { seasonalVegetables } = useSeasonalVegetables()
  const { isLoved, isWantToTry, toggleLoved, toggleWantToTry } = useFavorites()

  const handleExport = async () => {
    try {
      await exportAsImage('shopping-list-export')
    } catch (error) {
      console.error('导出失败:', error)
    }
  }

  const handleCopyText = async () => {
    const text = generateShareText(items, vegetables)
    const success = await copyToClipboard(text)
    if (!success) {
      console.error('复制失败')
    }
  }

  const handleQuickAdd = (vegetableId: string) => {
    addItem(vegetableId, 1)
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-white mb-8">
          🛒 买菜清单
        </h1>

        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Plus size={24} />
              快速添加
            </h2>
            <ChalkButton
              variant="secondary"
              size="sm"
              onClick={() => setShowQuickAdd(!showQuickAdd)}
            >
              {showQuickAdd ? '收起' : '展开'}
            </ChalkButton>
          </div>

          {showQuickAdd && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {seasonalVegetables.map((vegetable) => (
                <VegetableCard
                  key={vegetable.id}
                  vegetable={vegetable}
                  isLoved={isLoved(vegetable.id)}
                  isWantToTry={isWantToTry(vegetable.id)}
                  isInShoppingList={isInList(vegetable.id)}
                  onToggleLoved={() => toggleLoved(vegetable.id)}
                  onToggleWantToTry={() => toggleWantToTry(vegetable.id)}
                  onAddToShoppingList={() => handleQuickAdd(vegetable.id)}
                  onClick={() => setSelectedVegetableId(vegetable.id)}
                />
              ))}
            </div>
          )}
        </div>

        <div className="mb-8">
          <ShoppingList
            items={items}
            vegetables={vegetables}
            onToggleChecked={toggleChecked}
            onUpdateQuantity={updateQuantity}
            onRemoveItem={removeItem}
            onClearList={clearList}
            onClearChecked={clearChecked}
            onExport={handleExport}
            onCopyText={handleCopyText}
          />
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-start gap-3">
            <Info className="w-6 h-6 text-blue-400 flex-shrink-0 mt-0.5" />
            <div className="text-gray-200">
              <h3 className="text-lg font-bold text-white mb-2">清单导出说明</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-400">•</span>
                  点击「复制清单」可以将清单内容复制到剪贴板，方便粘贴分享
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">•</span>
                  点击「导出图片」可以将清单保存为图片，便于打印或分享
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">•</span>
                  勾选已购买的项目后，可点击「清空已购买」批量移除
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">•</span>
                  点击「+」「-」按钮可以调整购买数量
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
