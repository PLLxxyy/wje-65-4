import { useState, useEffect, useCallback } from 'react';
import { UserFavorites } from '../types';

const STORAGE_KEY = 'vegetable_favorites';
const DEFAULT_FAVORITES: UserFavorites = {
  loved: [],
  wantToTry: [],
};

function loadFavorites(): UserFavorites {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        loved: Array.isArray(parsed.loved) ? parsed.loved : [],
        wantToTry: Array.isArray(parsed.wantToTry) ? parsed.wantToTry : [],
      };
    }
  } catch {
    return DEFAULT_FAVORITES;
  }
  return DEFAULT_FAVORITES;
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<UserFavorites>(loadFavorites);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const addToLoved = useCallback((id: string) => {
    setFavorites(prev => ({
      ...prev,
      loved: prev.loved.includes(id) ? prev.loved : [...prev.loved, id],
    }));
  }, []);

  const removeFromLoved = useCallback((id: string) => {
    setFavorites(prev => ({
      ...prev,
      loved: prev.loved.filter(item => item !== id),
    }));
  }, []);

  const addToWantToTry = useCallback((id: string) => {
    setFavorites(prev => ({
      ...prev,
      wantToTry: prev.wantToTry.includes(id) ? prev.wantToTry : [...prev.wantToTry, id],
    }));
  }, []);

  const removeFromWantToTry = useCallback((id: string) => {
    setFavorites(prev => ({
      ...prev,
      wantToTry: prev.wantToTry.filter(item => item !== id),
    }));
  }, []);

  const toggleLoved = useCallback((id: string) => {
    setFavorites(prev => ({
      ...prev,
      loved: prev.loved.includes(id)
        ? prev.loved.filter(item => item !== id)
        : [...prev.loved, id],
    }));
  }, []);

  const toggleWantToTry = useCallback((id: string) => {
    setFavorites(prev => ({
      ...prev,
      wantToTry: prev.wantToTry.includes(id)
        ? prev.wantToTry.filter(item => item !== id)
        : [...prev.wantToTry, id],
    }));
  }, []);

  const isLoved = useCallback((id: string) => favorites.loved.includes(id), [favorites.loved]);

  const isWantToTry = useCallback((id: string) => favorites.wantToTry.includes(id), [favorites.wantToTry]);

  const clearAll = useCallback(() => {
    setFavorites(DEFAULT_FAVORITES);
  }, []);

  return {
    loved: favorites.loved,
    wantToTry: favorites.wantToTry,
    addToLoved,
    removeFromLoved,
    addToWantToTry,
    removeFromWantToTry,
    toggleLoved,
    toggleWantToTry,
    isLoved,
    isWantToTry,
    clearAll,
  };
}

export default useFavorites;
