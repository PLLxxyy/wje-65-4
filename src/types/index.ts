export type VegetableCategory = 'leaf' | 'root' | 'fruit' | 'mushroom';

export interface Vegetable {
  id: string;
  name: string;
  category: VegetableCategory;
  seasonMonths: number[];
  regions: string[];
  selectTips: string;
  storageMethod: string;
  recipe: string;
  emoji: string;
  description?: string;
}

export interface Region {
  id: string;
  name: string;
  climate: 'north' | 'south' | 'east' | 'west' | 'central';
}

export interface SolarTerm {
  name: string;
  date: string;
  month: number;
  tips: string[];
  vegetables: string[];
}

export interface UserFavorites {
  loved: string[];
  wantToTry: string[];
}

export interface ShoppingItem {
  vegetableId: string;
  quantity: number;
  checked: boolean;
}

export interface AppState {
  selectedRegion: string;
  selectedMonth: number;
  selectedCategory: VegetableCategory | 'all';
}

export interface RecentViewedItem {
  vegetableId: string;
  viewedAt: number;
}

export const categoryNames: Record<VegetableCategory | 'all', string> = {
  all: '全部',
  leaf: '叶菜类',
  root: '根茎类',
  fruit: '瓜果类',
  mushroom: '菌菇类',
};

export const categoryColors: Record<VegetableCategory, string> = {
  leaf: 'bg-veggie-leaf',
  root: 'bg-amber-700',
  fruit: 'bg-veggie-pumpkin',
  mushroom: 'bg-veggie-mushroom',
};

export const monthNames = [
  '一月', '二月', '三月', '四月', '五月', '六月',
  '七月', '八月', '九月', '十月', '十一月', '十二月',
];
