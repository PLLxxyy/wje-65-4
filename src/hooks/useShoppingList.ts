import { useState, useEffect, useCallback, useMemo } from 'react';
import { ShoppingItem } from '../types';

const STORAGE_KEY = 'vegetable_shopping_list';

export function useShoppingList() {
  const [items, setItems] = useState<ShoppingItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = useCallback((vegetableId: string, quantity: number = 1) => {
    setItems(prev => {
      const existing = prev.find(item => item.vegetableId === vegetableId);
      if (existing) {
        return prev.map(item =>
          item.vegetableId === vegetableId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { vegetableId, quantity, checked: false }];
    });
  }, []);

  const removeItem = useCallback((vegetableId: string) => {
    setItems(prev => prev.filter(item => item.vegetableId !== vegetableId));
  }, []);

  const updateQuantity = useCallback((vegetableId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(vegetableId);
      return;
    }
    setItems(prev =>
      prev.map(item =>
        item.vegetableId === vegetableId
          ? { ...item, quantity }
          : item
      )
    );
  }, [removeItem]);

  const toggleChecked = useCallback((vegetableId: string) => {
    setItems(prev =>
      prev.map(item =>
        item.vegetableId === vegetableId
          ? { ...item, checked: !item.checked }
          : item
      )
    );
  }, []);

  const isInList = useCallback((vegetableId: string) => {
    return items.some(item => item.vegetableId === vegetableId);
  }, [items]);

  const getItemQuantity = useCallback((vegetableId: string) => {
    const item = items.find(item => item.vegetableId === vegetableId);
    return item ? item.quantity : 0;
  }, [items]);

  const clearList = useCallback(() => {
    setItems([]);
  }, []);

  const clearChecked = useCallback(() => {
    setItems(prev => prev.filter(item => !item.checked));
  }, []);

  const addFromVegetableIds = useCallback((ids: string[]) => {
    setItems(prev => {
      const newItems = [...prev];
      ids.forEach(id => {
        const existing = newItems.find(item => item.vegetableId === id);
        if (!existing) {
          newItems.push({ vegetableId: id, quantity: 1, checked: false });
        }
      });
      return newItems;
    });
  }, []);

  const totalItems = useMemo(() => {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }, [items]);

  const checkedItems = useMemo(() => {
    return items.reduce((sum, item) => item.checked ? sum + item.quantity : sum, 0);
  }, [items]);

  return {
    items,
    addItem,
    removeItem,
    updateQuantity,
    toggleChecked,
    isInList,
    getItemQuantity,
    clearList,
    clearChecked,
    addFromVegetableIds,
    totalItems,
    checkedItems,
  };
}

export default useShoppingList;
