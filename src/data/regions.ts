export interface Region {
  id: string;
  name: string;
  climate: 'north' | 'south' | 'east' | 'west' | 'central';
}

const regions: Region[] = [
  { id: 'heilongjiang', name: '黑龙江', climate: 'north' },
  { id: 'jilin', name: '吉林', climate: 'north' },
  { id: 'liaoning', name: '辽宁', climate: 'north' },
  { id: 'beijing', name: '北京', climate: 'north' },
  { id: 'tianjin', name: '天津', climate: 'north' },
  { id: 'hebei', name: '河北', climate: 'north' },
  { id: 'shanxi', name: '山西', climate: 'north' },
  { id: 'neimenggu', name: '内蒙古', climate: 'north' },
  { id: 'shaanxi', name: '陕西', climate: 'north' },
  { id: 'gansu', name: '甘肃', climate: 'north' },
  { id: 'qinghai', name: '青海', climate: 'north' },
  { id: 'ningxia', name: '宁夏', climate: 'north' },
  { id: 'xinjiang', name: '新疆', climate: 'north' },
  { id: 'shanghai', name: '上海', climate: 'east' },
  { id: 'jiangsu', name: '江苏', climate: 'east' },
  { id: 'zhejiang', name: '浙江', climate: 'east' },
  { id: 'anhui', name: '安徽', climate: 'east' },
  { id: 'fujian', name: '福建', climate: 'east' },
  { id: 'jiangxi', name: '江西', climate: 'east' },
  { id: 'shandong', name: '山东', climate: 'east' },
  { id: 'taiwan', name: '台湾', climate: 'east' },
  { id: 'henan', name: '河南', climate: 'central' },
  { id: 'hubei', name: '湖北', climate: 'central' },
  { id: 'hunan', name: '湖南', climate: 'central' },
  { id: 'guangdong', name: '广东', climate: 'south' },
  { id: 'guangxi', name: '广西', climate: 'south' },
  { id: 'hainan', name: '海南', climate: 'south' },
  { id: 'xianggang', name: '香港', climate: 'south' },
  { id: 'aomen', name: '澳门', climate: 'south' },
  { id: 'chongqing', name: '重庆', climate: 'west' },
  { id: 'sichuan', name: '四川', climate: 'west' },
  { id: 'guizhou', name: '贵州', climate: 'west' },
  { id: 'yunnan', name: '云南', climate: 'west' },
  { id: 'xizang', name: '西藏', climate: 'west' },
];

export function getRegionById(id: string): Region | undefined {
  return regions.find(region => region.id === id);
}

export default regions;
