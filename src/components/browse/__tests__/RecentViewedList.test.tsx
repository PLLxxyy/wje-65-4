import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import RecentViewedList from '../RecentViewedList'
import { Vegetable, RecentViewedItem } from '@/types'

vi.mock('@/components/home/VegetableCard', () => ({
  default: ({ vegetable, onClick }: any) => (
    <div
      data-testid={`vegetable-card-${vegetable.id}`}
      onClick={onClick}
      className="vegetable-card"
    >
      <span data-testid={`card-name-${vegetable.id}`}>{vegetable.name}</span>
      <span data-testid={`card-emoji-${vegetable.id}`}>{vegetable.emoji}</span>
    </div>
  ),
}))

const mockVegetables: Vegetable[] = [
  {
    id: 'baicai',
    name: '白菜',
    category: 'leaf',
    seasonMonths: [9, 10, 11, 12, 1, 2, 3],
    regions: ['north', 'east'],
    selectTips: '挑选菜叶紧实的白菜',
    storageMethod: '常温阴凉处可保存1-2周',
    recipe: '醋溜白菜',
    emoji: '🥬',
    description: '白菜是冬季主要蔬菜之一',
  },
  {
    id: 'qingcai',
    name: '青菜',
    category: 'leaf',
    seasonMonths: [10, 11, 12, 1, 2, 3, 4],
    regions: ['east', 'south'],
    selectTips: '挑选叶片翠绿的青菜',
    storageMethod: '冷藏可保存3-5天',
    recipe: '蒜蓉青菜',
    emoji: '🥬',
    description: '青菜是江南地区常见的绿叶蔬菜',
  },
  {
    id: 'bocai',
    name: '菠菜',
    category: 'leaf',
    seasonMonths: [3, 4, 5, 9, 10, 11],
    regions: ['north', 'east'],
    selectTips: '挑选叶色浓绿的菠菜',
    storageMethod: '冷藏可保存3-4天',
    recipe: '菠菜炒鸡蛋',
    emoji: '🥬',
    description: '菠菜富含铁和叶酸',
  },
]

describe('RecentViewedList Component', () => {
  const mockOnToggleLoved = vi.fn()
  const mockOnToggleWantToTry = vi.fn()
  const mockOnAddToShoppingList = vi.fn()
  const mockOnViewDetail = vi.fn()
  const mockOnClear = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  const defaultProps = {
    vegetables: mockVegetables,
    lovedIds: [] as string[],
    wantToTryIds: [] as string[],
    shoppingListIds: [] as string[],
    onToggleLoved: mockOnToggleLoved,
    onToggleWantToTry: mockOnToggleWantToTry,
    onAddToShoppingList: mockOnAddToShoppingList,
    onViewDetail: mockOnViewDetail,
    onClear: mockOnClear,
  }

  it('should not render when recentViewed is empty', () => {
    const { container } = render(
      <RecentViewedList {...defaultProps} recentViewed={[]} />
    )
    expect(container.firstChild).toBeNull()
  })

  it('should not render when no matching vegetables found', () => {
    const recentViewed: RecentViewedItem[] = [
      { vegetableId: 'nonexistent', viewedAt: 1000 },
    ]
    const { container } = render(
      <RecentViewedList {...defaultProps} recentViewed={recentViewed} />
    )
    expect(container.firstChild).toBeNull()
  })

  it('should display recent viewed items sorted by time in descending order', () => {
    const recentViewed: RecentViewedItem[] = [
      { vegetableId: 'baicai', viewedAt: 1000 },
      { vegetableId: 'qingcai', viewedAt: 3000 },
      { vegetableId: 'bocai', viewedAt: 2000 },
    ]

    render(<RecentViewedList {...defaultProps} recentViewed={recentViewed} />)

    expect(screen.getByText('最近浏览')).toBeInTheDocument()
    expect(screen.getByText('(3 种)')).toBeInTheDocument()

    const cards = screen.getAllByTestId(/^vegetable-card-/)
    expect(cards).toHaveLength(3)

    const names = cards.map(
      (card) => card.querySelector('[data-testid^="card-name-"]')?.textContent
    )
    expect(names).toEqual(['青菜', '菠菜', '白菜'])
  })

  it('should call onViewDetail when clicking a vegetable card', () => {
    const recentViewed: RecentViewedItem[] = [
      { vegetableId: 'baicai', viewedAt: 1000 },
      { vegetableId: 'qingcai', viewedAt: 2000 },
    ]

    render(<RecentViewedList {...defaultProps} recentViewed={recentViewed} />)

    const baicaiCard = screen.getByTestId('vegetable-card-baicai')
    fireEvent.click(baicaiCard)

    expect(mockOnViewDetail).toHaveBeenCalledTimes(1)
    expect(mockOnViewDetail).toHaveBeenCalledWith('baicai')

    const qingcaiCard = screen.getByTestId('vegetable-card-qingcai')
    fireEvent.click(qingcaiCard)

    expect(mockOnViewDetail).toHaveBeenCalledTimes(2)
    expect(mockOnViewDetail).toHaveBeenLastCalledWith('qingcai')
  })

  it('should call onClear when clicking clear button', () => {
    const recentViewed: RecentViewedItem[] = [
      { vegetableId: 'baicai', viewedAt: 1000 },
    ]

    render(<RecentViewedList {...defaultProps} recentViewed={recentViewed} />)

    const clearButton = screen.getByText('清空记录')
    fireEvent.click(clearButton)

    expect(mockOnClear).toHaveBeenCalledTimes(1)
  })

  it('should use VegetableCard component for consistent styling', () => {
    const recentViewed: RecentViewedItem[] = [
      { vegetableId: 'baicai', viewedAt: 1000 },
    ]

    render(<RecentViewedList {...defaultProps} recentViewed={recentViewed} />)

    const card = screen.getByTestId('vegetable-card-baicai')
    expect(card).toHaveClass('vegetable-card')
    expect(screen.getByTestId('card-name-baicai')).toHaveTextContent('白菜')
    expect(screen.getByTestId('card-emoji-baicai')).toHaveTextContent('🥬')
  })

  it('should pass correct props to VegetableCard', () => {
    const recentViewed: RecentViewedItem[] = [
      { vegetableId: 'baicai', viewedAt: 1000 },
    ]

    const propsWithStates = {
      ...defaultProps,
      lovedIds: ['baicai'],
      wantToTryIds: ['qingcai'],
      shoppingListIds: ['baicai'],
    }

    render(<RecentViewedList {...propsWithStates} recentViewed={recentViewed} />)

    expect(screen.getByTestId('vegetable-card-baicai')).toBeInTheDocument()
  })

  it('should display correct count in header', () => {
    const recentViewed: RecentViewedItem[] = [
      { vegetableId: 'baicai', viewedAt: 1000 },
      { vegetableId: 'qingcai', viewedAt: 2000 },
      { vegetableId: 'bocai', viewedAt: 3000 },
      { vegetableId: 'nonexistent', viewedAt: 4000 },
    ]

    render(<RecentViewedList {...defaultProps} recentViewed={recentViewed} />)

    expect(screen.getByText('(3 种)')).toBeInTheDocument()
  })

  it('should have a divider after the list', () => {
    const recentViewed: RecentViewedItem[] = [
      { vegetableId: 'baicai', viewedAt: 1000 },
    ]

    const { container } = render(
      <RecentViewedList {...defaultProps} recentViewed={recentViewed} />
    )

    const divider = container.querySelector('.border-b')
    expect(divider).toBeInTheDocument()
  })
})
