import { useState, useEffect, useCallback } from 'react';
import { RecentViewedItem } from '../types';

const STORAGE_KEY = 'vegetable_recent_viewed';
const MAX_ITEMS = 20;

function loadRecentViewed(): RecentViewedItem[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed.filter(
          (item) =>
            typeof item.vegetableId === 'string' &&
            typeof item.viewedAt === 'number'
        );
      }
    }
  } catch {
    return [];
  }
  return [];
}

export function useRecentViewed() {
  const [recentViewed, setRecentViewed] = useState<RecentViewedItem[]>(loadRecentViewed);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recentViewed));
  }, [recentViewed]);

  const addViewed = useCallback((vegetableId: string) => {
    setRecentViewed((prev) => {
      const filtered = prev.filter((item) => item.vegetableId !== vegetableId);
      const newItem: RecentViewedItem = {
        vegetableId,
        viewedAt: Date.now(),
      };
      const updated = [newItem, ...filtered];
      return updated.slice(0, MAX_ITEMS);
    });
  }, []);

  const clearAll = useCallback(() => {
    setRecentViewed([]);
  }, []);

  const recentViewedIds = recentViewed.map((item) => item.vegetableId);

  return {
    recentViewed,
    recentViewedIds,
    addViewed,
    clearAll,
  };
}

export default useRecentViewed;
