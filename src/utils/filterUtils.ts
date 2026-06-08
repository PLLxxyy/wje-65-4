import type { Vegetable, VegetableCategory } from '../types';

export function filterByMonth(vegetables: Vegetable[], month: number): Vegetable[] {
  return vegetables.filter(v => v.seasonMonths.includes(month));
}

export function filterByRegion(vegetables: Vegetable[], regionId: string): Vegetable[] {
  return vegetables.filter(v => v.regions.includes(regionId));
}

export function filterByCategory(
  vegetables: Vegetable[],
  category: VegetableCategory | 'all'
): Vegetable[] {
  if (category === 'all') return vegetables;
  return vegetables.filter(v => v.category === category);
}

export function filterBySeasonAndRegion(
  vegetables: Vegetable[],
  month: number,
  regionId: string
): Vegetable[] {
  return vegetables.filter(
    v => v.seasonMonths.includes(month) && v.regions.includes(regionId)
  );
}

export function sortVegetablesByName(vegetables: Vegetable[]): Vegetable[] {
  return [...vegetables].sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'));
}

export function getVegetableById(
  vegetables: Vegetable[],
  id: string
): Vegetable | undefined {
  return vegetables.find(v => v.id === id);
}

export function searchVegetables(
  vegetables: Vegetable[],
  keyword: string
): Vegetable[] {
  const lowerKeyword = keyword.toLowerCase();
  return vegetables.filter(v =>
    v.name.toLowerCase().includes(lowerKeyword) ||
    v.description?.toLowerCase().includes(lowerKeyword)
  );
}
