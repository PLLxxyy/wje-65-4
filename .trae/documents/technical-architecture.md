## 1. 架构设计

```mermaid
graph TD
    A["浏览器"] --> B["React 应用层"]
    B --> C["组件层 Components"]
    B --> D["数据层 Data"]
    B --> E["工具层 Utils"]
    B --> F["状态管理 State"]
    C --> C1["页面组件"]
    C --> C2["通用组件"]
    D --> D1["蔬菜数据"]
    D --> D2["节气数据"]
    D --> D3["地区数据"]
    E --> E1["日期工具"]
    E --> E2["导出工具"]
    E --> E3["筛选工具"]
    F --> F1["React Hooks"]
    F --> F2["LocalStorage"]
```

## 2. 技术描述

- **前端框架**: React@18 + TypeScript + Vite
- **样式方案**: TailwindCSS@3 + 自定义CSS变量
- **初始化工具**: vite-init
- **后端**: 无后端，纯前端应用
- **数据存储**: LocalStorage 存储用户收藏和买菜清单
- **图片导出**: html2canvas 库

## 3. 目录结构

```
src/
├── components/          # 组件目录
│   ├── layout/       # 布局组件
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── home/         # 首页组件
│   │   ├── RegionSelector.tsx
│   │   ├── MonthSelector.tsx
│   │   ├── VegetableCard.tsx
│   │   └── SolarTermTip.tsx
│   ├── browse/       # 浏览页组件
│   │   ├── CategoryFilter.tsx
│   │   └── VegetableGrid.tsx
│   ├── detail/       # 详情组件
│   │   └── VegetableDetail.tsx
│   ├── favorites/    # 收藏组件
│   │   └── FavoritesList.tsx
│   │   └── FavoriteItem.tsx
│   └── shopping/     # 买菜清单组件
│   │   ├── ShoppingList.tsx
│   │   └── ExportButton.tsx
│   └── common/       # 通用组件
│       ├── ChalkButton.tsx
│       └── ChalkCard.tsx
├── data/             # 数据目录
│   ├── vegetables.ts    # 蔬菜数据
│   ├── regions.ts     # 地区数据
│   └── solarTerms.ts # 二十四节气数据
├── hooks/            # 自定义Hooks
│   ├── useSeasonalVegetables.ts
│   ├── useFavorites.ts
│   └── useShoppingList.ts
│   └── useSolarTerm.ts
├── utils/            # 工具函数
│   ├── dateUtils.ts
│   ├── exportUtils.ts
│   └── filterUtils.ts
├── types/            # 类型定义
│   └── index.ts
├── App.tsx
├── main.tsx
└── index.css
```

## 4. 类型定义

```typescript
// 蔬菜类型
interface Vegetable {
  id: string;
  name: string;
  category: 'leaf' | 'root' | 'fruit' | 'mushroom';
  seasonMonths: number[];
  regions: string[];
  selectTips: string;
  storageMethod: string;
  recipe: string;
  emoji: string;
}

// 地区类型
interface Region {
  id: string;
  name: string;
  climate: string;
}

// 节气类型
interface SolarTerm {
  name: string;
  date: string;
  tips: string[];
}

// 用户收藏
interface UserFavorites {
  loved: string[];
  wantToTry: string[];
}

// 买菜清单项
interface ShoppingItem {
  vegetableId: string;
  quantity: number;
  checked: boolean;
}
```

## 5. 核心模块职责

### 5.1 数据层 (data/)
- **vegetables.ts**: 50+种蔬菜数据，包含名称、分类、应季月份、适宜地区、挑选技巧、储存方法、推荐做法
- **regions.ts**: 全国主要省市数据，按气候区域划分
- **solarTerms.ts**: 二十四节气数据及养生建议

### 5.2 组件层 (components/)
- 按页面和功能模块划分，每个组件职责单一
- 通用组件独立管理，便于复用
- 组件粒度适中，避免过大或过小

### 5.3 Hooks层 (hooks/)
- **useSeasonalVegetables.ts**: 根据地区和月份筛选当季蔬菜
- **useFavorites.ts**: 管理用户收藏（爱吃/想试试）
- **useShoppingList.ts**: 管理买菜清单
- **useSolarTerm.ts**: 获取当前节气和养生提示

### 5.4 工具层 (utils/)
- **dateUtils.ts**: 日期处理、节气计算
- **exportUtils.ts**: 图片导出功能（使用 html2canvas）
- **filterUtils.ts**: 蔬菜筛选逻辑

## 6. 状态管理

- 使用 React Hooks + LocalStorage 管理应用状态
- 用户收藏和买菜清单持久化到 LocalStorage
- 页面间状态通过 React Context 或 URL 参数传递

## 7. 第三方依赖

- `react` ^18.2.0
- `react-dom` ^18.2.0
- `react-router-dom` ^6.20.0
- `typescript` ^5.3.0
- `tailwindcss` ^3.4.0
- `html2canvas` ^1.4.0
