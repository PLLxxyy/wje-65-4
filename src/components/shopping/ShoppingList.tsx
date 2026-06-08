import React from 'react'
import { ShoppingItem, Vegetable } from '@/types'
import { formatDate, getCurrentDate } from '@/utils/dateUtils'
import { Check, Plus, Minus, Trash2, Copy, Download, CheckCheck } from 'lucide-react'
import ChalkButton from '@/components/common/ChalkButton'
import ExportButton from './ExportButton'
import { cn } from '@/lib/utils'

interface ShoppingListProps {
  items: ShoppingItem[]
  vegetables: Vegetable[]
  onToggleChecked: (id: string) => void
  onUpdateQuantity: (id: string, quantity: number) => void
  onRemoveItem: (id: string) => void
  onClearList: () => void
  onClearChecked: () => void
  onExport: () => void
  onCopyText: () => void
}

export default function ShoppingList({
  items,
  vegetables,
  onToggleChecked,
  onUpdateQuantity,
  onRemoveItem,
  onClearList,
  onClearChecked,
  onExport,
  onCopyText,
}: ShoppingListProps) {
  const getVegetableById = (id: string): Vegetable | undefined => {
    return vegetables.find((v) => v.id === id)
  }

  const checkedCount = items.filter((item) => item.checked).length
  const totalCount = items.length
  const progress = totalCount > 0 ? (checkedCount / totalCount) * 100 : 0

  const currentDate = formatDate(getCurrentDate())

  const handleDecrease = (id: string, currentQuantity: number) => {
    if (currentQuantity > 1) {
      onUpdateQuantity(id, currentQuantity - 1)
    }
  }

  const handleIncrease = (id: string, currentQuantity: number) => {
    onUpdateQuantity(id, currentQuantity + 1)
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        className="relative rounded-xl shadow-2xl overflow-hidden"
        style={{
          background: '#fffef5',
          backgroundImage: `
            linear-gradient(#e8e4d9 1px, transparent 1px),
            linear-gradient(90deg, #e8e4d9 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px',
          backgroundPosition: '-1px -1px',
        }}
      >
        <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-red-400/20 to-transparent pointer-events-none" />
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-red-400/30 via-red-400/10 to-transparent pointer-events-none" />

        <div
          id="shopping-list-export"
          className="relative p-6 md:p-8"
        >
          <div className="text-center mb-6">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2" style={{ fontFamily: 'serif' }}>
              🛒 购物清单
            </h2>
            <p className="text-gray-600 text-lg">{currentDate}</p>
          </div>

          {items.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-700 font-medium">
                  购买进度
                </span>
                <span className="text-gray-600">
                  <span className="font-bold text-green-600">{checkedCount}</span>
                  <span className="mx-1">/</span>
                  <span className="font-bold">{totalCount}</span>
                  <span className="ml-1">项</span>
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-500 ease-out rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {items.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📝</div>
              <p className="text-gray-500 text-xl">购物清单是空的</p>
              <p className="text-gray-400 mt-2">快去添加一些蔬菜吧！</p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => {
                const vegetable = getVegetableById(item.vegetableId)
                if (!vegetable) return null

                return (
                  <div
                    key={item.vegetableId}
                    className={cn(
                      'flex items-center gap-3 p-3 bg-white/70 backdrop-blur-sm rounded-lg border border-gray-200/50',
                      'transition-all duration-300',
                      item.checked && 'bg-green-50/80 border-green-200',
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => onToggleChecked(item.vegetableId)}
                      className={cn(
                        'w-6 h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200',
                        item.checked
                          ? 'bg-green-500 border-green-500 text-white'
                          : 'border-gray-300 hover:border-green-400',
                      )}
                    >
                      {item.checked && <Check size={16} />}
                    </button>

                    <span className="text-2xl flex-shrink-0">{vegetable.emoji}</span>

                    <span
                      className={cn(
                        'flex-1 text-gray-800 font-medium text-lg transition-all duration-200',
                        item.checked && 'line-through text-gray-400',
                      )}
                    >
                      {vegetable.name}
                    </span>

                    <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-0.5">
                      <button
                        type="button"
                        onClick={() => handleDecrease(item.vegetableId, item.quantity)}
                        disabled={item.quantity <= 1}
                        className="w-7 h-7 flex items-center justify-center rounded-md text-gray-600 hover:bg-white hover:text-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-8 text-center font-medium text-gray-700">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleIncrease(item.vegetableId, item.quantity)}
                        className="w-7 h-7 flex items-center justify-center rounded-md text-gray-600 hover:bg-white hover:text-gray-800 transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.vegetableId)}
                      className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                )
              })}
            </div>
          )}

          {items.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <ChalkButton
                variant="success"
                size="sm"
                onClick={onCopyText}
                className="gap-2"
              >
                <Copy size={18} />
                复制清单
              </ChalkButton>

              <ChalkButton
                variant="secondary"
                size="sm"
                onClick={onClearChecked}
                disabled={checkedCount === 0}
                className="gap-2"
              >
                <CheckCheck size={18} />
                清空已购买
              </ChalkButton>

              <ExportButton onClick={onExport} disabled={items.length === 0} />

              <ChalkButton
                variant="danger"
                size="sm"
                onClick={onClearList}
                className="gap-2"
              >
                <Trash2 size={18} />
                清空清单
              </ChalkButton>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
