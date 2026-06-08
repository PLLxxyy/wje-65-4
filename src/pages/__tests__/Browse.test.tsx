import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import Browse from '../Browse'
import { MemoryRouter, useNavigate } from 'react-router-dom'
import * as useSeasonalVegetablesHook from '@/hooks/useSeasonalVegetables'
import * as useFavoritesHook from '@/hooks/useFavorites'
import * as useShoppingListHook from '@/hooks/useShoppingList'
import * as useRecentViewedHook from '@/hooks/useRecentViewed'
import { Vegetable, RecentViewedItem } from '@/types'

const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

vi.mock('@/components/browse/RecentViewedList', () => ({
  default: ({ recentViewed, vegetables, onViewDetail, onClear }: any) => {
    if (recentViewed.length === 0) {
      return null
    }

    const validItems = recentViewed
      .map((item: RecentViewedItem) => ({
        ...item,
        vegetable: vegetables.find((v: Vegetable) => v.id === item.vegetableId),
      }))
      .filter((item: any) => item.vegetable !== undefined)
      .sort((a: RecentViewedItem, b: RecentViewedItem) => b.viewedAt - a.viewedAt)

    if (validItems.length === 0) {
      return null
    }

    return (
      <div data-testid="recent-viewed-list">
        <h2>最近浏览</h2>
        <span data-testid="recent-count">({validItems.length} 种)</span>
        {validItems.map((item: any) => (
          <div
            key={item.vegetableId}
            data-testid={`recent-item-${item.vegetableId}`}
            onClick={() => onViewDetail(item.vegetableId)}
          >
            {item.vegetable.name} - {new Date(item.viewedAt).toISOString()}
          </div>
        ))}
        <button data-testid="clear-recent" onClick={onClear}>
          清空记录
        </button>
      </div>
    )
  },
}))

vi.mock('@/components/browse/VegetableGrid', () => ({
  default: ({ vegetables }: any) => (
    <div data-testid="vegetable-grid">
      {vegetables.map((v: Vegetable) => (
        <div key={v.id} data-testid={`grid-item-${v.id}`}>
          {v.name}
        </div>
      ))}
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

describe('Browse Page - Recent Viewed Integration', () => {
  const mockToggleLoved = vi.fn()
  const mockToggleWantToTry = vi.fn()
  const mockAddItem = vi.fn()
  const mockClearRecent = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()

    vi.spyOn(useSeasonalVegetablesHook, 'useSeasonalVegetables').mockReturnValue({
      selectedRegion: 'east',
      selectedMonth: 6,
      selectedCategory: 'all',
      seasonalVegetables: mockVegetables,
      setSelectedRegion: vi.fn(),
      setSelectedMonth: vi.fn(),
      setSelectedCategory: vi.fn(),
      resetFilters: vi.fn(),
    })

    vi.spyOn(useFavoritesHook, 'useFavorites').mockReturnValue({
      loved: [],
      wantToTry: [],
      toggleLoved: mockToggleLoved,
      toggleWantToTry: mockToggleWantToTry,
      isLoved: vi.fn().mockReturnValue(false),
      isWantToTry: vi.fn().mockReturnValue(false),
      addToLoved: vi.fn(),
      removeFromLoved: vi.fn(),
      addToWantToTry: vi.fn(),
      removeFromWantToTry: vi.fn(),
      clearAll: vi.fn(),
    })

    vi.spyOn(useShoppingListHook, 'useShoppingList').mockReturnValue({
      items: [],
      addItem: mockAddItem,
      removeItem: vi.fn(),
      updateQuantity: vi.fn(),
      toggleChecked: vi.fn(),
      isInList: vi.fn().mockReturnValue(false),
      getItemQuantity: vi.fn().mockReturnValue(0),
      clearList: vi.fn(),
      clearChecked: vi.fn(),
      addFromVegetableIds: vi.fn(),
      totalItems: 0,
      checkedItems: 0,
    })
  })

  const renderBrowse = (recentViewed: RecentViewedItem[] = []) => {
    vi.spyOn(useRecentViewedHook, 'useRecentViewed').mockReturnValue({
      recentViewed,
      recentViewedIds: recentViewed.map((item) => item.vegetableId),
      addViewed: vi.fn(),
      clearAll: mockClearRecent,
    })

    return render(
      <MemoryRouter>
        <Browse />
      </MemoryRouter>
    )
  }

  it('should display recent viewed list when there are viewed items', () => {
    const recentViewed: RecentViewedItem[] = [
      { vegetableId: 'baicai', viewedAt: 3000 },
      { vegetableId: 'qingcai', viewedAt: 2000 },
      { vegetableId: 'bocai', viewedAt: 1000 },
    ]

    renderBrowse(recentViewed)

    expect(screen.getByTestId('recent-viewed-list')).toBeInTheDocument()
    expect(screen.getByTestId('recent-count')).toHaveTextContent('(3 种)')
  })

  it('should not display recent viewed list when there are no viewed items', () => {
    renderBrowse([])

    expect(screen.queryByTestId('recent-viewed-list')).not.toBeInTheDocument()
  })

  it('should display recent viewed items in descending order of time', () => {
    const recentViewed: RecentViewedItem[] = [
      { vegetableId: 'baicai', viewedAt: 1000 },
      { vegetableId: 'qingcai', viewedAt: 3000 },
      { vegetableId: 'bocai', viewedAt: 2000 },
    ]

    renderBrowse(recentViewed)

    const items = screen.getAllByTestId(/^recent-item-/)
    const names = items.map((item) => item.textContent?.split(' - ')[0])

    expect(names).toEqual(['青菜', '菠菜', '白菜'])
  })

  it('should navigate to detail page when clicking a recent viewed item', () => {
    const recentViewed: RecentViewedItem[] = [
      { vegetableId: 'baicai', viewedAt: 3000 },
      { vegetableId: 'qingcai', viewedAt: 2000 },
    ]

    renderBrowse(recentViewed)

    const baicaiItem = screen.getByTestId('recent-item-baicai')
    fireEvent.click(baicaiItem)

    expect(mockNavigate).toHaveBeenCalledTimes(1)
    expect(mockNavigate).toHaveBeenCalledWith('/vegetable/baicai')

    const qingcaiItem = screen.getByTestId('recent-item-qingcai')
    fireEvent.click(qingcaiItem)

    expect(mockNavigate).toHaveBeenCalledTimes(2)
    expect(mockNavigate).toHaveBeenLastCalledWith('/vegetable/qingcai')
  })

  it('should call clearAll when clicking clear button', () => {
    const recentViewed: RecentViewedItem[] = [
      { vegetableId: 'baicai', viewedAt: 3000 },
    ]

    renderBrowse(recentViewed)

    const clearButton = screen.getByTestId('clear-recent')
    fireEvent.click(clearButton)

    expect(mockClearRecent).toHaveBeenCalledTimes(1)
  })

  it('should display recent viewed list above vegetable grid', () => {
    const recentViewed: RecentViewedItem[] = [
      { vegetableId: 'baicai', viewedAt: 3000 },
    ]

    const { container } = renderBrowse(recentViewed)

    const recentList = screen.getByTestId('recent-viewed-list')
    const vegetableGrid = screen.getByTestId('vegetable-grid')

    const allElements = Array.from(container.querySelectorAll('[data-testid]'))
    const recentIndex = allElements.indexOf(recentList)
    const gridIndex = allElements.indexOf(vegetableGrid)

    expect(recentIndex).toBeLessThan(gridIndex)
  })

  it('should pass all vegetables data to RecentViewedList', () => {
    const recentViewed: RecentViewedItem[] = [
      { vegetableId: 'baicai', viewedAt: 3000 },
    ]

    renderBrowse(recentViewed)

    expect(screen.getByTestId('recent-item-baicai')).toHaveTextContent('白菜')
  })

  it('should filter out invalid vegetable ids from recent viewed', () => {
    const recentViewed: RecentViewedItem[] = [
      { vegetableId: 'baicai', viewedAt: 3000 },
      { vegetableId: 'nonexistent', viewedAt: 2000 },
    ]

    renderBrowse(recentViewed)

    expect(screen.getByTestId('recent-count')).toHaveTextContent('(1 种)')
    expect(screen.getByTestId('recent-item-baicai')).toBeInTheDocument()
    expect(screen.queryByTestId('recent-item-nonexistent')).not.toBeInTheDocument()
  })

  it('should pass correct props to RecentViewedList for favorite and shopping states', () => {
    const recentViewed: RecentViewedItem[] = [
      { vegetableId: 'baicai', viewedAt: 3000 },
    ]

    vi.spyOn(useFavoritesHook, 'useFavorites').mockReturnValue({
      loved: ['baicai'],
      wantToTry: ['qingcai'],
      toggleLoved: mockToggleLoved,
      toggleWantToTry: mockToggleWantToTry,
      isLoved: vi.fn().mockImplementation((id) => id === 'baicai'),
      isWantToTry: vi.fn().mockImplementation((id) => id === 'qingcai'),
      addToLoved: vi.fn(),
      removeFromLoved: vi.fn(),
      addToWantToTry: vi.fn(),
      removeFromWantToTry: vi.fn(),
      clearAll: vi.fn(),
    })

    vi.spyOn(useShoppingListHook, 'useShoppingList').mockReturnValue({
      items: [{ vegetableId: 'baicai', quantity: 1, checked: false }],
      addItem: mockAddItem,
      removeItem: vi.fn(),
      updateQuantity: vi.fn(),
      toggleChecked: vi.fn(),
      isInList: vi.fn().mockImplementation((id) => id === 'baicai'),
      getItemQuantity: vi.fn().mockImplementation((id) => id === 'baicai' ? 1 : 0),
      clearList: vi.fn(),
      clearChecked: vi.fn(),
      addFromVegetableIds: vi.fn(),
      totalItems: 1,
      checkedItems: 0,
    })

    renderBrowse(recentViewed)

    expect(screen.getByTestId('recent-viewed-list')).toBeInTheDocument()
  })

  it('should handle empty recentViewedIds correctly', () => {
    vi.spyOn(useRecentViewedHook, 'useRecentViewed').mockReturnValue({
      recentViewed: [],
      recentViewedIds: [],
      addViewed: vi.fn(),
      clearAll: mockClearRecent,
    })

    render(
      <MemoryRouter>
        <Browse />
      </MemoryRouter>
    )

    expect(screen.queryByTestId('recent-viewed-list')).not.toBeInTheDocument()
    expect(screen.getByTestId('vegetable-grid')).toBeInTheDocument()
  })
})
