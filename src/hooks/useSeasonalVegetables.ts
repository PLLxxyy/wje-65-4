import { useState, useMemo } from 'react';
import { vegetables } from '../data/vegetables';
import { filterBySeasonAndRegion, filterByCategory } from '../utils/filterUtils';
import { getCurrentMonth } from '../utils/dateUtils';
import type { Vegetable, VegetableCategory } from '../types';

export function useSeasonalVegetables() {
  const [selectedRegion, setSelectedRegion] = useState<string>('east');
  const [selectedMonth, setSelectedMonth] = useState<number>(getCurrentMonth());
  const [selectedCategory, setSelectedCategory] = useState<VegetableCategory | 'all'>('all');

  const seasonalVegetables = useMemo(() => {
    const filteredBySeason = filterBySeasonAndRegion(vegetables, selectedMonth, selectedRegion);
    return filterByCategory(filteredBySeason, selectedCategory);
  }, [selectedRegion, selectedMonth, selectedCategory]);

  const resetFilters = () => {
    setSelectedRegion('east');
    setSelectedMonth(getCurrentMonth());
    setSelectedCategory('all');
  };

  return {
    selectedRegion,
    selectedMonth,
    selectedCategory,
    seasonalVegetables,
    setSelectedRegion,
    setSelectedMonth,
    setSelectedCategory,
    resetFilters,
  };
}
