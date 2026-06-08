import React from 'react'
import { Vegetable, categoryNames, categoryColors } from '@/types'
import { getMonthRangeText } from '@/utils/dateUtils'
import { ArrowLeft, Heart, Star, ShoppingCart, Check, Info, Droplets, ChefHat, Calendar, Tag } from 'lucide-react'
import ChalkCard from '@/components/common/ChalkCard'
import ChalkButton from '@/components/common/ChalkButton'
import { cn } from '@/lib/utils'

interface VegetableDetailProps {
  vegetable: Vegetable
  isLoved: boolean
  isWantToTry: boolean
  isInShoppingList: boolean
  onToggleLoved: () => void
  onToggleWantToTry: () => void
  onAddToShoppingList: () => void
  onBack: () => void
}

interface SectionProps {
  icon: React.ReactNode
  title: string
  children: React.ReactNode
}

function Section({ icon, title, children }: SectionProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3 text-yellow-200">
        <span className="flex-shrink-0">{icon}</span>
        <h3 className="text-lg font-bold tracking-wide" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>
          {title}
        </h3>
      </div>
      <div className="pl-9 text-emerald-50/90 leading-relaxed" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.2)' }}>
        {children}
      </div>
    </div>
  )
}

function Divider() {
  return (
    <div className="py-4">
      <div className="border-t-2 border-dashed border-emerald-400/30" style={{
        borderImage: 'repeating-linear-gradient(90deg, rgba(167, 243, 208, 0.4) 0px, rgba(167, 243, 208, 0.4) 8px, transparent 8px, transparent 12px) 1'
      }} />
    </div>
  )
}

export default function VegetableDetail({
  vegetable,
  isLoved,
  isWantToTry,
  isInShoppingList,
  onToggleLoved,
  onToggleWantToTry,
  onAddToShoppingList,
  onBack,
}: VegetableDetailProps) {
  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <ChalkButton
            variant="secondary"
            onClick={onBack}
            className="group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 transition-transform duration-200 group-hover:-translate-x-1" />
            返回
          </ChalkButton>
        </div>

        <ChalkCard className="overflow-hidden" hoverable={false}>
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex flex-col items-center lg:items-start gap-6 lg:w-1/3">
              <div
                className="relative group"
                style={{
                  fontSize: 'clamp(6rem, 20vw, 10rem)',
                  lineHeight: 1,
                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
                  transition: 'transform 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.1) rotate(-3deg)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1) rotate(0deg)'
                }}
              >
                {vegetable.emoji}
              </div>

              <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                <span className={cn(
                  'px-4 py-1.5 rounded-full text-white font-semibold text-sm',
                  categoryColors[vegetable.category],
                  'shadow-lg shadow-black/20'
                )}>
                  <span className="flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5" />
                    {categoryNames[vegetable.category]}
                  </span>
                </span>
              </div>
            </div>

            <div className="flex-1 space-y-6">
              <div className="space-y-3">
                <h1
                  className="text-4xl md:text-5xl font-bold text-yellow-200 tracking-wide"
                  style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.4)' }}
                >
                  {vegetable.name}
                </h1>

                <div className="flex items-center gap-2 text-emerald-200">
                  <Calendar className="w-5 h-5 flex-shrink-0" />
                  <span className="font-medium" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>
                    应季：{getMonthRangeText(vegetable.seasonMonths)}
                  </span>
                </div>

                {vegetable.description && (
                  <p className="text-emerald-50/80 leading-relaxed" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.2)' }}>
                    {vegetable.description}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-3">
                <ChalkButton
                  variant={isLoved ? 'danger' : 'secondary'}
                  onClick={onToggleLoved}
                  className="flex-1 min-w-[140px] group"
                >
                  <Heart
                  className={cn(
                    'w-4 h-4 mr-2 transition-transform duration-200',
                    isLoved && 'fill-current',
                    'group-hover:scale-110'
                  )}
                />
                  {isLoved ? '已爱吃' : '爱吃'}
                </ChalkButton>

                <ChalkButton
                  variant={isWantToTry ? 'success' : 'secondary'}
                  onClick={onToggleWantToTry}
                  className="flex-1 min-w-[140px] group"
                >
                  <Star
                    className={cn(
                      'w-4 h-4 mr-2 transition-transform duration-200',
                      isWantToTry && 'fill-current',
                      'group-hover:scale-110'
                    )}
                  />
                  {isWantToTry ? '已想试试' : '想试试'}
                </ChalkButton>
              </div>

              <ChalkButton
                variant={isInShoppingList ? 'success' : 'primary'}
                onClick={onAddToShoppingList}
                className="w-full group"
                size="lg"
              >
                {isInShoppingList ? (
                  <>
                    <Check className="w-5 h-5 mr-2 transition-transform duration-200 group-hover:scale-110" />
                    已在购物清单
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5 mr-2 transition-transform duration-200 group-hover:scale-110" />
                    加入购物清单
                  </>
                )}
              </ChalkButton>
            </div>
          </div>

          <Divider />

          <div className="space-y-6">
            <Section
              icon={<Info className="w-6 h-6" />}
              title="挑选技巧"
            >
              {vegetable.selectTips}
            </Section>

            <Divider />

            <Section
              icon={<Droplets className="w-6 h-6" />}
              title="储存方法"
            >
              {vegetable.storageMethod}
            </Section>

            <Divider />

            <Section
              icon={<ChefHat className="w-6 h-6" />}
              title="推荐做法"
            >
              {vegetable.recipe}
            </Section>
          </div>
        </ChalkCard>
      </div>
    </div>
  )
}
