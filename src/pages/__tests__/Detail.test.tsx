import React from 'react'
import { render, screen, waitFor, cleanup } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import Detail from '../Detail'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import * as useFavoritesHook from '@/hooks/useFavorites'
import * as useShoppingListHook from '@/hooks/useShoppingList'
import * as useRecentViewedHook from '@/hooks/useRecentViewed'

vi.mock('@/hooks/useFavorites')
vi.mock('@/hooks/useShoppingList')
vi.mock('@/hooks/useRecentViewed')
vi.mock('@/components/detail/VegetableDetail', () => ({
  default: ({ vegetable, onBack }: any) => (
    <div data-testid="vegetable-detail">
      <h1>{vegetable.name}</h1>
      <button onClick={onBack}>Back</button>
    </div>
  ),
}))
vi.mock('@/components/home/VegetableCard', () => ({
  default: ({ vegetable, onClick }: any) => (
    <div data-testid="vegetable-card" onClick={onClick}>
      {vegetable.name}
    </div>
  ),
}))

describe('Detail Page - Recent Viewed Integration', () => {
  const mockAddViewed = vi.fn()
  const mockToggleLoved = vi.fn()
  const mockToggleWantToTry = vi.fn()
  const mockIsLoved = vi.fn().mockReturnValue(false)
  const mockIsWantToTry = vi.fn().mockReturnValue(false)
  const mockAddItem = vi.fn()
  const mockIsInList = vi.fn().mockReturnValue(false)

  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.clear()

    vi.spyOn(useFavoritesHook, 'default').mockReturnValue({
      toggleLoved: mockToggleLoved,
      toggleWantToTry: mockToggleWantToTry,
      isLoved: mockIsLoved,
      isWantToTry: mockIsWantToTry,
      loved: [],
      wantToTry: [],
    } as any)

    vi.spyOn(useShoppingListHook, 'default').mockReturnValue({
      addItem: mockAddItem,
      isInList: mockIsInList,
      items: [],
    } as any)

    vi.spyOn(useRecentViewedHook, 'default').mockReturnValue({
      addViewed: mockAddViewed,
      recentViewed: [],
      recentViewedIds: [],
      clearAll: vi.fn(),
    } as any)
  })

  const renderWithRouter = (id: string) => {
    return render(
      <MemoryRouter initialEntries={[`/vegetable/${id}`]}>
        <Routes>
          <Route path="/vegetable/:id" element={<Detail />} />
        </Routes>
      </MemoryRouter>
    )
  }

  it('should call addViewed when entering detail page', async () => {
    renderWithRouter('baicai')

    await waitFor(() => {
      expect(screen.getByTestId('vegetable-detail')).toBeInTheDocument()
    })

    expect(mockAddViewed).toHaveBeenCalledTimes(1)
    expect(mockAddViewed).toHaveBeenCalledWith('baicai')
  })

  it('should not call addViewed when vegetable is not found', async () => {
    renderWithRouter('nonexistent')

    await waitFor(() => {
      expect(screen.getByText('404')).toBeInTheDocument()
    })

    expect(mockAddViewed).not.toHaveBeenCalled()
  })

  it('should call addViewed with correct id for different vegetables', async () => {
    renderWithRouter('baicai')

    await waitFor(() => {
      expect(screen.getByTestId('vegetable-detail')).toBeInTheDocument()
    })

    expect(mockAddViewed).toHaveBeenCalledTimes(1)
    expect(mockAddViewed).toHaveBeenCalledWith('baicai')

    vi.clearAllMocks()
    cleanup()

    render(
      <MemoryRouter initialEntries={[`/vegetable/qingcai`]}>
        <Routes>
          <Route path="/vegetable/:id" element={<Detail />} />
        </Routes>
      </MemoryRouter>
    )

    await waitFor(() => {
      expect(screen.getByTestId('vegetable-detail')).toBeInTheDocument()
    })

    expect(mockAddViewed).toHaveBeenCalledTimes(1)
    expect(mockAddViewed).toHaveBeenCalledWith('qingcai')
  })
})
