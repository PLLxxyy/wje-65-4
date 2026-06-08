import React, { useState } from 'react'
import { Sun, Leaf, Heart, ChevronDown, ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SolarTermTipProps {
  termName: string
  termDate: string
  tips: string[]
  vegetables: string[]
  className?: string
}

const vegetableEmojis: Record<string, string> = {
  '白菜': '🥬',
  '菠菜': '🥬',
  '芹菜': '🥬',
  '韭菜': '🥬',
  '生菜': '🥬',
  '油菜': '🥬',
  '西兰花': '🥦',
  '花椰菜': '🥦',
  '萝卜': '🥕',
  '胡萝卜': '🥕',
  '土豆': '🥔',
  '红薯': '🍠',
  '山药': '🥔',
  '莲藕': '🪷',
  '番茄': '🍅',
  '西红柿': '🍅',
  '茄子': '🍆',
  '辣椒': '🌶️',
  '青椒': '🫑',
  '黄瓜': '🥒',
  '丝瓜': '🥒',
  '冬瓜': '🥒',
  '南瓜': '🎃',
  '苦瓜': '🥒',
  '洋葱': '🧅',
  '大蒜': '🧄',
  '姜': '🫚',
  '葱': '🧅',
  '玉米': '🌽',
  '豌豆': '🫛',
  '毛豆': '🫛',
  '蚕豆': '🫛',
  '扁豆': '🫛',
  '蘑菇': '🍄',
  '香菇': '🍄',
  '木耳': '🍄',
  '银耳': '🍄',
  '竹笋': '🎋',
  '莴笋': '🥬',
  '茭白': '🌾',
  '莼菜': '🌿',
  '苋菜': '🥬',
  '空心菜': '🥬',
  '茼蒿': '🥬',
  '香菜': '🌿',
  '茴香': '🌿',
  '芥菜': '🥬',
  '雪菜': '🥬',
  '榨菜': '🥬',
  '大头菜': '🥬',
}

function getVegetableEmoji(vegetable: string): string {
  for (const [key, emoji] of Object.entries(vegetableEmojis)) {
    if (vegetable.includes(key)) {
      return emoji
    }
  }
  return '🥗'
}

export default function SolarTermTip({
  termName,
  termDate,
  tips,
  vegetables,
  className,
}: SolarTermTipProps) {
  const [isExpanded, setIsExpanded] = useState(true)

  return (
    <div className={cn('scroll-paper relative p-6', className)}>
      <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-b from-amber-800/30 to-transparent rounded-t" />
      <div className="absolute bottom-0 left-0 right-0 h-3 bg-gradient-to-t from-amber-800/30 to-transparent rounded-b" />
      
      <div className="absolute left-4 top-2 bottom-2 w-1 bg-amber-700/20" />
      <div className="absolute right-4 top-2 bottom-2 w-1 bg-amber-700/20" />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4 pb-4 border-b-2 border-amber-700/30">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-gradient-to-br from-red-600 to-red-800 text-white shadow-lg">
              <Sun className="w-6 h-6" />
            </div>
            <div>
              <h2 
                className="text-3xl font-bold text-amber-900"
                style={{ fontFamily: "'Ma Shan Zheng', cursive" }}
              >
                {termName}
              </h2>
              <p className="text-amber-700 text-sm mt-1">{termDate}</p>
            </div>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 rounded-full hover:bg-amber-700/10 transition-colors duration-200"
            aria-label={isExpanded ? '收起' : '展开'}
          >
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-amber-700" />
            ) : (
              <ChevronDown className="w-5 h-5 text-amber-700" />
            )}
          </button>
        </div>

        <div
          className={cn(
            'overflow-hidden transition-all duration-500 ease-in-out',
            isExpanded ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
          )}
        >
          <div className="space-y-6">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-full bg-emerald-600 text-white shrink-0 mt-1">
                <Heart className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h3 
                  className="text-xl font-bold text-amber-800 mb-3"
                  style={{ fontFamily: "'Ma Shan Zheng', cursive" }}
                >
                  养生建议
                </h3>
                <ul className="space-y-2">
                  {tips.map((tip, index) => (
                    <li 
                      key={index}
                      className="flex items-start gap-2 text-amber-900/90"
                    >
                      <span className="text-red-600 font-bold mt-0.5">•</span>
                      <span className="leading-relaxed">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-full bg-green-600 text-white shrink-0 mt-1">
                <Leaf className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h3 
                  className="text-xl font-bold text-amber-800 mb-3"
                  style={{ fontFamily: "'Ma Shan Zheng', cursive" }}
                >
                  当季蔬菜
                </h3>
                <div className="flex flex-wrap gap-3">
                  {vegetables.map((vegetable, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 shadow-sm hover:shadow-md transition-shadow duration-200"
                    >
                      <span className="text-2xl">{getVegetableEmoji(vegetable)}</span>
                      <span className="text-amber-900 font-medium">{vegetable}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-16 h-4 bg-gradient-to-b from-amber-600 to-amber-700 rounded-t-lg shadow-md" />
      <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-4 bg-gradient-to-t from-amber-600 to-amber-700 rounded-b-lg shadow-md" />
    </div>
  )
}
