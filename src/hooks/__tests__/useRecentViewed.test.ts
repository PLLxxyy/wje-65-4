import { renderHook, act } from '@testing-library/react'
import { useRecentViewed } from '../useRecentViewed'

const STORAGE_KEY = 'vegetable_recent_viewed'

describe('useRecentViewed', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.useFakeTimers()
  })

  afterEach(() => {
    localStorage.clear()
    vi.useRealTimers()
  })

  it('should initialize with empty array when no data in localStorage', () => {
    const { result } = renderHook(() => useRecentViewed())
    expect(result.current.recentViewed).toEqual([])
    expect(result.current.recentViewedIds).toEqual([])
  })

  it('should load existing data from localStorage', () => {
    const mockData = [
      { vegetableId: 'baicai', viewedAt: 1000 },
      { vegetableId: 'qingcai', viewedAt: 2000 },
    ]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockData))

    const { result } = renderHook(() => useRecentViewed())
    expect(result.current.recentViewed).toEqual(mockData)
    expect(result.current.recentViewedIds).toEqual(['baicai', 'qingcai'])
  })

  it('should add new viewed item to the beginning', () => {
    const { result } = renderHook(() => useRecentViewed())

    act(() => {
      vi.setSystemTime(1000)
      result.current.addViewed('baicai')
    })

    expect(result.current.recentViewed).toEqual([
      { vegetableId: 'baicai', viewedAt: 1000 },
    ])
    expect(result.current.recentViewedIds).toEqual(['baicai'])

    act(() => {
      vi.setSystemTime(2000)
      result.current.addViewed('qingcai')
    })

    expect(result.current.recentViewed).toEqual([
      { vegetableId: 'qingcai', viewedAt: 2000 },
      { vegetableId: 'baicai', viewedAt: 1000 },
    ])
    expect(result.current.recentViewedIds).toEqual(['qingcai', 'baicai'])
  })

  it('should update timestamp and move to top when viewing same vegetable again', () => {
    const { result } = renderHook(() => useRecentViewed())

    act(() => {
      vi.setSystemTime(1000)
      result.current.addViewed('baicai')
    })

    act(() => {
      vi.setSystemTime(2000)
      result.current.addViewed('qingcai')
    })

    act(() => {
      vi.setSystemTime(3000)
      result.current.addViewed('baicai')
    })

    expect(result.current.recentViewed).toEqual([
      { vegetableId: 'baicai', viewedAt: 3000 },
      { vegetableId: 'qingcai', viewedAt: 2000 },
    ])
    expect(result.current.recentViewedIds).toEqual(['baicai', 'qingcai'])
  })

  it('should persist data to localStorage', () => {
    const { result } = renderHook(() => useRecentViewed())

    act(() => {
      vi.setSystemTime(1000)
      result.current.addViewed('baicai')
    })

    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    expect(saved).toEqual([{ vegetableId: 'baicai', viewedAt: 1000 }])
  })

  it('should limit to maximum 20 items', () => {
    const { result } = renderHook(() => useRecentViewed())

    act(() => {
      for (let i = 0; i < 25; i++) {
        vi.setSystemTime(i * 1000)
        result.current.addViewed(`vegetable-${i}`)
      }
    })

    expect(result.current.recentViewed).toHaveLength(20)
    expect(result.current.recentViewed[0].vegetableId).toBe('vegetable-24')
    expect(result.current.recentViewed[19].vegetableId).toBe('vegetable-5')
  })

  it('should clear all items', () => {
    const { result } = renderHook(() => useRecentViewed())

    act(() => {
      result.current.addViewed('baicai')
      result.current.addViewed('qingcai')
    })

    expect(result.current.recentViewed).toHaveLength(2)

    act(() => {
      result.current.clearAll()
    })

    expect(result.current.recentViewed).toEqual([])
    expect(result.current.recentViewedIds).toEqual([])
    expect(localStorage.getItem(STORAGE_KEY)).toBe('[]')
  })

  it('should handle invalid localStorage data gracefully', () => {
    localStorage.setItem(STORAGE_KEY, 'invalid json')
    const { result } = renderHook(() => useRecentViewed())
    expect(result.current.recentViewed).toEqual([])
  })

  it('should filter out invalid items from localStorage', () => {
    const invalidData = [
      { vegetableId: 'baicai', viewedAt: 1000 },
      { invalid: 'data' },
      { vegetableId: 123, viewedAt: 'not a number' },
    ]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(invalidData))

    const { result } = renderHook(() => useRecentViewed())
    expect(result.current.recentViewed).toEqual([
      { vegetableId: 'baicai', viewedAt: 1000 },
    ])
  })
})
