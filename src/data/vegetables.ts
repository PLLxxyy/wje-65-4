import type { Vegetable } from '../types';

export const vegetables: Vegetable[] = [
  {
    id: 'baicai',
    name: '白菜',
    category: 'leaf',
    seasonMonths: [9, 10, 11, 12, 1, 2, 3],
    regions: ['north', 'northeast', 'northwest', 'northchina', 'east', 'central', 'southwest'],
    selectTips: '挑选菜叶紧实、包心饱满、无虫眼、菜叶鲜亮的白菜，手感越重说明水分越足。',
    storageMethod: '常温阴凉处可保存1-2周，切开后用保鲜膜包裹冷藏可保存3-5天。',
    recipe: '醋溜白菜，大火快炒保留脆嫩口感。',
    emoji: '🥬',
    description: '白菜是中国北方冬季的主要蔬菜之一，富含维生素C和膳食纤维，有"百菜不如白菜"的美誉。'
  },
  {
    id: 'qingcai',
    name: '青菜',
    category: 'leaf',
    seasonMonths: [10, 11, 12, 1, 2, 3, 4],
    regions: ['east', 'south', 'central', 'northchina', 'southwest'],
    selectTips: '挑选叶片翠绿、叶柄短粗、无黄叶、无虫斑的青菜，株型挺拔的更新鲜。',
    storageMethod: '用保鲜膜包裹或装入保鲜袋，冷藏可保存3-5天，不宜存放过久。',
    recipe: '蒜蓉青菜，热油爆香蒜末后快炒。',
    emoji: '🥬',
    description: '青菜是江南地区最常见的绿叶蔬菜，口感清甜，富含维生素和矿物质。'
  },
  {
    id: 'bocai',
    name: '菠菜',
    category: 'leaf',
    seasonMonths: [3, 4, 5, 9, 10, 11],
    regions: ['north', 'northeast', 'northwest', 'northchina', 'east', 'central', 'southwest', 'south'],
    selectTips: '挑选叶色浓绿、叶片厚实、茎部短粗、无抽苔开花的菠菜。',
    storageMethod: '用湿纸巾包裹根部，装入保鲜袋冷藏可保存3-4天。',
    recipe: '菠菜炒鸡蛋，菠菜焯水去草酸后与鸡蛋同炒。',
    emoji: '🥬',
    description: '菠菜富含铁和叶酸，是补血养颜的优质蔬菜，烹饪前焯水可去除草酸。'
  },
  {
    id: 'youcai',
    name: '油菜',
    category: 'leaf',
    seasonMonths: [3, 4, 5, 9, 10, 11, 12],
    regions: ['north', 'northchina', 'east', 'central', 'southwest', 'south'],
    selectTips: '挑选叶片翠绿有光泽、茎部脆嫩、无黄叶和虫眼的油菜。',
    storageMethod: '装入保鲜袋冷藏可保存2-3天，建议尽快食用。',
    recipe: '清炒油菜，大火快炒保持翠绿和脆嫩。',
    emoji: '🥦',
    description: '油菜口感清脆，富含维生素C和膳食纤维，是春季的时令蔬菜。'
  },
  {
    id: 'shengcai',
    name: '生菜',
    category: 'leaf',
    seasonMonths: [3, 4, 5, 9, 10, 11],
    regions: ['north', 'northchina', 'east', 'south', 'central', 'southwest'],
    selectTips: '挑选叶片完整、色泽鲜绿、无黄斑、无虫眼、手感脆嫩的生菜。',
    storageMethod: '用厨房纸吸干水分，装入保鲜袋冷藏可保存3-5天。',
    recipe: '蚝油生菜，沸水焯烫后淋上蚝油。',
    emoji: '🥗',
    description: '生菜口感脆嫩，可生食也可热炒，是制作沙拉和火锅的常用食材。'
  },
  {
    id: 'youmaicai',
    name: '油麦菜',
    category: 'leaf',
    seasonMonths: [4, 5, 6, 9, 10],
    regions: ['north', 'northchina', 'east', 'south', 'central', 'southwest'],
    selectTips: '挑选叶片嫩绿、茎部短细、无黄叶、无枯萎的油麦菜。',
    storageMethod: '装入保鲜袋冷藏可保存2-3天，不宜久存。',
    recipe: '豆豉鲮鱼油麦菜，用罐头豆豉鲮鱼快炒。',
    emoji: '🥬',
    description: '油麦菜口感鲜嫩，带有淡淡的清香，富含维生素A和维生素C。'
  },
  {
    id: 'kongxincai',
    name: '空心菜',
    category: 'leaf',
    seasonMonths: [5, 6, 7, 8, 9],
    regions: ['south', 'east', 'central', 'southwest'],
    selectTips: '挑选茎部粗壮、叶色翠绿、无黄叶、茎部不发软的空心菜。',
    storageMethod: '用湿纸巾包裹根部，冷藏可保存1-2天，最好当天食用。',
    recipe: '蒜蓉空心菜，大火快炒，出锅前淋入少许香醋。',
    emoji: '🥬',
    description: '空心菜是夏季的主要绿叶蔬菜，口感清爽，有清热解暑的功效。'
  },
  {
    id: 'jiucai',
    name: '韭菜',
    category: 'leaf',
    seasonMonths: [3, 4, 5, 9, 10, 11],
    regions: ['north', 'northeast', 'northwest', 'northchina', 'east', 'central', 'southwest', 'south'],
    selectTips: '挑选叶片肥厚、叶色浓绿、根部整齐、无枯叶的韭菜，春韭品质最佳。',
    storageMethod: '用湿纸巾包裹根部，装入保鲜袋冷藏可保存2-3天。',
    recipe: '韭菜炒鸡蛋，鸡蛋炒至半熟加入韭菜快炒。',
    emoji: '🌱',
    description: '韭菜有"春食则香，夏食则臭"之说，春季韭菜最为鲜嫩，具有温中开胃的功效。'
  },
  {
    id: 'qincai',
    name: '芹菜',
    category: 'leaf',
    seasonMonths: [9, 10, 11, 12, 1, 2, 3, 4],
    regions: ['north', 'northeast', 'northwest', 'northchina', 'east', 'central', 'southwest'],
    selectTips: '挑选茎部粗壮、质地脆嫩、叶色翠绿、无黄叶的芹菜，掐一下茎部易断的更嫩。',
    storageMethod: '用保鲜膜包裹或装入保鲜袋，冷藏可保存1-2周。',
    recipe: '芹菜炒香干，芹菜切段与香干同炒，清淡爽口。',
    emoji: '🥬',
    description: '芹菜富含膳食纤维和芹菜素，有降血压、清肠胃的功效，西芹和本芹各有风味。'
  },
  {
    id: 'xiangcai',
    name: '香菜',
    category: 'leaf',
    seasonMonths: [3, 4, 5, 9, 10, 11, 12],
    regions: ['north', 'northchina', 'east', 'south', 'central', 'southwest'],
    selectTips: '挑选叶片完整、色泽鲜绿、香气浓郁、无黄叶的香菜。',
    storageMethod: '根部浸水保鲜，或装入保鲜袋冷藏可保存3-5天，也可洗净切段冷冻。',
    recipe: '凉拌香菜，香菜切段加入蒜末、生抽、香醋拌匀。',
    emoji: '🌿',
    description: '香菜是常用的调味蔬菜，香气独特，能去腥增香，适合做汤、凉拌和点缀。'
  },
  {
    id: 'tonghao',
    name: '茼蒿',
    category: 'leaf',
    seasonMonths: [3, 4, 5, 9, 10, 11],
    regions: ['north', 'northchina', 'east', 'central', 'southwest'],
    selectTips: '挑选叶片嫩绿、茎部短细、无黄叶、无虫眼的茼蒿。',
    storageMethod: '装入保鲜袋冷藏可保存2-3天，建议尽快食用。',
    recipe: '蒜蓉茼蒿，大火快炒，出锅前撒上蒜末。',
    emoji: '🥬',
    description: '茼蒿又叫皇帝菜，口感清香脆嫩，富含胡萝卜素和维生素C，适合涮火锅。'
  },
  {
    id: 'wawacai',
    name: '娃娃菜',
    category: 'leaf',
    seasonMonths: [9, 10, 11, 12, 1, 2, 3],
    regions: ['north', 'northchina', 'east', 'central', 'southwest', 'south'],
    selectTips: '挑选个头均匀、包心紧实、叶片嫩黄、无虫眼的娃娃菜。',
    storageMethod: '常温阴凉处可保存1周左右，冷藏可保存2周。',
    recipe: '上汤娃娃菜，用高汤煮制，加入皮蛋和火腿丁。',
    emoji: '🥬',
    description: '娃娃菜是白菜的一个品种，口感更细嫩清甜，个头小巧，适合做上汤菜肴。'
  },
  {
    id: 'jiecai',
    name: '芥菜',
    category: 'leaf',
    seasonMonths: [10, 11, 12, 1, 2, 3],
    regions: ['south', 'east', 'central', 'southwest'],
    selectTips: '挑选叶片肥厚、叶色深绿、茎部脆嫩、无黄叶的芥菜。',
    storageMethod: '装入保鲜袋冷藏可保存3-5天，也可腌制后长期保存。',
    recipe: '清炒芥菜，大火快炒，可加入少许姜片去苦味。',
    emoji: '🥬',
    description: '芥菜略带苦味，有清热解毒的功效，也常被用来腌制咸菜和梅干菜。'
  },
  {
    id: 'xiancai',
    name: '苋菜',
    category: 'leaf',
    seasonMonths: [5, 6, 7, 8],
    regions: ['south', 'east', 'central', 'southwest', 'northchina'],
    selectTips: '挑选叶片鲜嫩、色泽鲜艳（红苋或绿苋）、无虫眼、茎部不纤维化的苋菜。',
    storageMethod: '装入保鲜袋冷藏可保存1-2天，最好当天食用。',
    recipe: '蒜香苋菜，大火快炒，红苋菜会煮出红色汤汁。',
    emoji: '🥬',
    description: '苋菜富含铁和钙，有"六月苋，当鸡蛋；七月苋，金不换"的说法，是夏季的时令蔬菜。'
  },
  {
    id: 'muercai',
    name: '木耳菜',
    category: 'leaf',
    seasonMonths: [5, 6, 7, 8, 9],
    regions: ['south', 'east', 'central', 'southwest'],
    selectTips: '挑选叶片肥厚、色泽深绿、叶面光滑、无虫眼的木耳菜。',
    storageMethod: '装入保鲜袋冷藏可保存2-3天。',
    recipe: '蒜蓉木耳菜，快炒至叶片变软即可，口感滑嫩。',
    emoji: '🥬',
    description: '木耳菜叶片肥厚，口感滑嫩如木耳，富含维生素和膳食纤维，有清热润燥的功效。'
  },
  {
    id: 'luobo',
    name: '萝卜',
    category: 'root',
    seasonMonths: [9, 10, 11, 12, 1, 2],
    regions: ['north', 'northeast', 'northwest', 'northchina', 'east', 'central', 'southwest'],
    selectTips: '挑选表皮光滑、色泽均匀、手感沉重、无根须分叉的萝卜，冬萝卜品质最佳。',
    storageMethod: '常温阴凉处可保存1-2个月，切掉顶部叶子可防止发芽。',
    recipe: '萝卜牛腩煲，萝卜切块与牛腩慢炖，吸收汤汁精华。',
    emoji: '🥕',
    description: '萝卜有"小人参"的美誉，白萝卜生吃润肺，熟吃补气，是秋冬季节的养生佳品。'
  },
  {
    id: 'huluobo',
    name: '胡萝卜',
    category: 'root',
    seasonMonths: [9, 10, 11, 12, 1, 2, 3],
    regions: ['north', 'northeast', 'northwest', 'northchina', 'east', 'central', 'southwest', 'south'],
    selectTips: '挑选表皮光滑、色泽橙红、根须少、体型适中的胡萝卜。',
    storageMethod: '常温阴凉处可保存2-3周，冷藏可保存1个月。',
    recipe: '胡萝卜炒肉丝，胡萝卜切丝与肉丝同炒，油炒更利于胡萝卜素吸收。',
    emoji: '🥕',
    description: '胡萝卜富含β-胡萝卜素，对眼睛和皮肤有益，油炒或与肉类同煮更易吸收。'
  },
  {
    id: 'tudou',
    name: '土豆',
    category: 'root',
    seasonMonths: [5, 6, 7, 8, 9, 10],
    regions: ['north', 'northeast', 'northwest', 'northchina', 'east', 'central', 'southwest', 'south'],
    selectTips: '挑选表皮光滑、无芽眼、无青皮、体型圆润的土豆，青皮和发芽的有毒不能食用。',
    storageMethod: '阴凉通风避光处可保存1-2个月，避免与苹果放在一起。',
    recipe: '酸辣土豆丝，土豆丝焯水后快炒，加入香醋和干辣椒。',
    emoji: '🥔',
    description: '土豆是全球第四大粮食作物，富含淀粉和维生素C，做法多样，是最受欢迎的蔬菜之一。'
  },
  {
    id: 'hongshu',
    name: '红薯',
    category: 'root',
    seasonMonths: [9, 10, 11, 12, 1],
    regions: ['north', 'northchina', 'east', 'south', 'central', 'southwest'],
    selectTips: '挑选表皮光滑、无黑斑、无破损、体型饱满的红薯，存放越久越甜。',
    storageMethod: '阴凉通风干燥处可保存1-2个月，温度低于10℃易冻伤。',
    recipe: '烤红薯，烤箱200℃烤40-60分钟，香甜软糯。',
    emoji: '🍠',
    description: '红薯富含膳食纤维和胡萝卜素，有"长寿食品"的美誉，能促进肠胃蠕动，预防便秘。'
  },
  {
    id: 'shanyao',
    name: '山药',
    category: 'root',
    seasonMonths: [10, 11, 12, 1, 2, 3],
    regions: ['north', 'northchina', 'east', 'central', 'southwest'],
    selectTips: '挑选表皮光滑、须根少、质地坚硬、无黑斑的山药，铁棍山药品质最佳。',
    storageMethod: '阴凉通风处可保存1-2个月，削皮后浸泡在水中防止氧化变黑。',
    recipe: '蓝莓山药，山药蒸熟压泥，淋上蓝莓酱。',
    emoji: '🥔',
    description: '山药是药食同源的食材，有健脾益胃、补肺益肾的功效，口感粉糯香甜。'
  },
  {
    id: 'lianou',
    name: '莲藕',
    category: 'root',
    seasonMonths: [9, 10, 11, 12, 1, 2],
    regions: ['east', 'south', 'central', 'southwest', 'northchina'],
    selectTips: '挑选藕节短粗、表皮微黄、无异味、藕孔干净的莲藕，七孔藕适合煲汤，九孔藕适合清炒。',
    storageMethod: '阴凉处可保存1-2周，切开后用保鲜膜包裹冷藏可保存3-5天。',
    recipe: '莲藕排骨汤，莲藕切块与排骨慢炖，汤清味鲜。',
    emoji: '🪷',
    description: '莲藕生用清热凉血，熟用健脾开胃，是中秋时节的应季食材，有"出淤泥而不染"的文化寓意。'
  },
  {
    id: 'yutou',
    name: '芋头',
    category: 'root',
    seasonMonths: [8, 9, 10, 11, 12],
    regions: ['south', 'east', 'central', 'southwest'],
    selectTips: '挑选表皮完整、无黑斑、须根少、手感沉重的芋头，荔浦芋头最为有名。',
    storageMethod: '阴凉通风处可保存1-2周，去皮时注意防止皮肤过敏。',
    recipe: '香芋蒸排骨，芋头切块垫盘底，上面放腌制好的排骨蒸熟。',
    emoji: '🥔',
    description: '芋头口感粉糯，富含膳食纤维，有健脾益胃、解毒消肿的功效。'
  },
  {
    id: 'yangcong',
    name: '洋葱',
    category: 'root',
    seasonMonths: [5, 6, 7, 8, 9, 10],
    regions: ['north', 'northeast', 'northwest', 'northchina', 'east', 'central', 'southwest', 'south'],
    selectTips: '挑选表皮干燥、完整有光泽、手感沉重、无发芽的洋葱，紫皮洋葱营养价值更高。',
    storageMethod: '阴凉通风干燥处可保存1-2个月，切开后冷藏可保存3-5天。',
    recipe: '洋葱炒牛肉，洋葱切丝与牛肉同炒，增香去腥。',
    emoji: '🧅',
    description: '洋葱被誉为"蔬菜皇后"，富含硫化物和槲皮素，有抗氧化、降血脂的功效。'
  },
  {
    id: 'dasuan',
    name: '大蒜',
    category: 'root',
    seasonMonths: [5, 6, 7, 8],
    regions: ['north', 'northeast', 'northwest', 'northchina', 'east', 'central', 'southwest', 'south'],
    selectTips: '挑选蒜头饱满、蒜瓣紧实、表皮完整、无发芽的大蒜，紫皮蒜辛辣味更浓。',
    storageMethod: '阴凉通风干燥处可保存数月，发芽后蒜苗也可食用。',
    recipe: '蒜蓉粉丝蒸虾，蒜末煸香后浇在虾和粉丝上蒸熟。',
    emoji: '🧄',
    description: '大蒜有"天然抗生素"之称，富含大蒜素，具有杀菌消炎、提高免疫力的功效。'
  },
  {
    id: 'shengjiang',
    name: '生姜',
    category: 'root',
    seasonMonths: [9, 10, 11, 12, 1],
    regions: ['south', 'east', 'central', 'southwest'],
    selectTips: '挑选表皮完整、颜色金黄、质地坚硬、无腐烂的生姜，嫩姜适合炒菜，老姜适合炖汤。',
    storageMethod: '用沙子掩埋或装入保鲜袋冷藏可保存1-2个月。',
    recipe: '姜母鸭，老姜与鸭肉慢炖，温补养生。',
    emoji: '🫚',
    description: '生姜是常用的调味品和中药材，有解表散寒、温中止呕的功效，"冬吃萝卜夏吃姜"是民间养生智慧。'
  },
  {
    id: 'biqi',
    name: '荸荠',
    category: 'root',
    seasonMonths: [11, 12, 1, 2, 3],
    regions: ['south', 'east', 'central'],
    selectTips: '挑选表皮紫黑、个大饱满、无破损、手感坚实的荸荠。',
    storageMethod: '阴凉通风处可保存1-2周，去皮后浸泡在水中防止变色。',
    recipe: '马蹄炒虾仁，荸荠切片与虾仁同炒，清甜爽脆。',
    emoji: '🥔',
    description: '荸荠又名马蹄，口感清甜脆嫩，可生食也可熟食，有清热化痰、生津止渴的功效。'
  },
  {
    id: 'zishu',
    name: '紫薯',
    category: 'root',
    seasonMonths: [9, 10, 11, 12, 1],
    regions: ['south', 'east', 'central', 'northchina'],
    selectTips: '挑选表皮光滑、颜色深紫、无黑斑、体型适中的紫薯。',
    storageMethod: '阴凉通风干燥处可保存1-2个月。',
    recipe: '紫薯粥，紫薯切块与大米同煮，色泽诱人，香甜可口。',
    emoji: '🍠',
    description: '紫薯富含花青素，比普通红薯营养价值更高，有抗氧化、延缓衰老的功效。'
  },
  {
    id: 'niubang',
    name: '牛蒡',
    category: 'root',
    seasonMonths: [9, 10, 11, 12, 1, 2],
    regions: ['north', 'northeast', 'northchina', 'east'],
    selectTips: '挑选表皮光滑、粗细均匀、质地坚硬、无空心的牛蒡。',
    storageMethod: '用报纸包裹冷藏可保存1-2周，切片后浸泡在水中防止氧化。',
    recipe: '牛蒡排骨汤，牛蒡切片与排骨慢炖，清香宜人。',
    emoji: '🥕',
    description: '牛蒡被誉为"东洋参"，富含膳食纤维和菊糖，有清热解毒、利咽化痰的功效。'
  },
  {
    id: 'fanqie',
    name: '番茄',
    category: 'fruit',
    seasonMonths: [5, 6, 7, 8, 9, 10],
    regions: ['north', 'northeast', 'northwest', 'northchina', 'east', 'central', 'southwest', 'south'],
    selectTips: '挑选颜色均匀、果形端正、有光泽、手感饱满有弹性的番茄，带蒂的更新鲜。',
    storageMethod: '常温阴凉处可保存3-5天，未成熟的可放苹果催熟。',
    recipe: '番茄炒蛋，酸甜可口，是最经典的家常菜。',
    emoji: '🍅',
    description: '番茄富含番茄红素，有抗氧化、保护心血管的功效，生吃补充维生素C，熟吃吸收番茄红素。'
  },
  {
    id: 'huanggua',
    name: '黄瓜',
    category: 'fruit',
    seasonMonths: [5, 6, 7, 8, 9],
    regions: ['north', 'northeast', 'northwest', 'northchina', 'east', 'central', 'southwest', 'south'],
    selectTips: '挑选表皮鲜绿、有光泽、带刺、手感坚实的黄瓜，顶花带刺的更新鲜。',
    storageMethod: '装入保鲜袋冷藏可保存3-5天。',
    recipe: '凉拌黄瓜，黄瓜拍碎加入蒜末、生抽、香醋、香油拌匀。',
    emoji: '🥒',
    description: '黄瓜含水量高达96%，是夏季解暑的佳品，生吃清热利尿，熟吃营养丰富。'
  },
  {
    id: 'qiezi',
    name: '茄子',
    category: 'fruit',
    seasonMonths: [6, 7, 8, 9],
    regions: ['north', 'northeast', 'northwest', 'northchina', 'east', 'central', 'southwest', 'south'],
    selectTips: '挑选表皮光滑、有光泽、颜色深紫、手感饱满有弹性的茄子，萼片下白色部分越小越嫩。',
    storageMethod: '装入保鲜袋冷藏可保存3-5天，不宜存放过久。',
    recipe: '鱼香茄子，茄子切条炸软后用鱼香汁烧制。',
    emoji: '🍆',
    description: '茄子富含维生素P，有保护心血管的功效，吸油能力强，烹饪时可先蒸或煎减少吸油。'
  },
  {
    id: 'lajiao',
    name: '辣椒',
    category: 'fruit',
    seasonMonths: [6, 7, 8, 9, 10],
    regions: ['south', 'east', 'central', 'southwest', 'north', 'northchina'],
    selectTips: '挑选表皮光滑、有光泽、颜色鲜艳、手感坚实的辣椒，形状越直越不辣，弯的更辣。',
    storageMethod: '装入保鲜袋冷藏可保存5-7天，也可晒干或腌制长期保存。',
    recipe: '青椒炒肉丝，青椒切丝与肉丝同炒，是经典的下饭菜。',
    emoji: '🌶️',
    description: '辣椒富含维生素C和辣椒素，能增进食欲、促进血液循环，有"辣妹子"的亲切称呼。'
  },
  {
    id: 'nangua',
    name: '南瓜',
    category: 'fruit',
    seasonMonths: [8, 9, 10, 11, 12],
    regions: ['north', 'northeast', 'northwest', 'northchina', 'east', 'central', 'southwest', 'south'],
    selectTips: '挑选表皮坚硬、有白霜、瓜蒂干枯、重量感强的南瓜，越沉越甜。',
    storageMethod: '完整南瓜常温阴凉处可保存1-2个月，切开后冷藏可保存1周。',
    recipe: '南瓜小米粥，南瓜切块与小米同煮，香甜养胃。',
    emoji: '🎃',
    description: '南瓜富含胡萝卜素和果胶，有补中益气、解毒杀虫的功效，是秋季的养生佳品。'
  },
  {
    id: 'donggua',
    name: '冬瓜',
    category: 'fruit',
    seasonMonths: [6, 7, 8, 9],
    regions: ['south', 'east', 'central', 'southwest', 'northchina'],
    selectTips: '挑选表皮深绿、有白霜、瓜形端正、手感坚实的冬瓜，越小越嫩。',
    storageMethod: '完整冬瓜常温阴凉处可保存1个月，切开后裹保鲜膜冷藏可保存3-5天。',
    recipe: '冬瓜排骨汤，冬瓜切块与排骨同炖，清淡解暑。',
    emoji: '🥒',
    description: '冬瓜含水量高、热量低，有清热解暑、利尿消肿的功效，是夏季的理想蔬菜。'
  },
  {
    id: 'sigua',
    name: '丝瓜',
    category: 'fruit',
    seasonMonths: [6, 7, 8, 9],
    regions: ['south', 'east', 'central', 'southwest', 'northchina'],
    selectTips: '挑选表皮鲜绿、有光泽、粗细均匀、手感柔软有弹性的丝瓜，过老会纤维化。',
    storageMethod: '装入保鲜袋冷藏可保存2-3天，建议尽快食用。',
    recipe: '丝瓜炒蛋，丝瓜切片与鸡蛋同炒，清淡鲜美。',
    emoji: '🥒',
    description: '丝瓜口感滑嫩，有清热化痰、凉血解毒的功效，夏天食用可解暑除烦。'
  },
  {
    id: 'kugua',
    name: '苦瓜',
    category: 'fruit',
    seasonMonths: [5, 6, 7, 8, 9],
    regions: ['south', 'east', 'central', 'southwest', 'northchina'],
    selectTips: '挑选表皮翠绿、果瘤饱满、手感坚实、无发黄的苦瓜，越直越好。',
    storageMethod: '装入保鲜袋冷藏可保存3-5天。',
    recipe: '苦瓜炒鸡蛋，苦瓜切片焯水去苦味后与鸡蛋同炒。',
    emoji: '🥒',
    description: '苦瓜有"君子菜"的美誉，味苦但不传味给其他食材，有清热解毒、明目清心的功效。'
  },
  {
    id: 'xihulu',
    name: '西葫芦',
    category: 'fruit',
    seasonMonths: [5, 6, 7, 8, 9],
    regions: ['north', 'northeast', 'northwest', 'northchina', 'east', 'central', 'southwest'],
    selectTips: '挑选表皮鲜绿、有光泽、大小适中、手感坚实的西葫芦，带蒂的更新鲜。',
    storageMethod: '装入保鲜袋冷藏可保存3-5天。',
    recipe: '西葫芦炒鸡蛋，西葫芦切片与鸡蛋同炒，清淡爽口。',
    emoji: '🥒',
    description: '西葫芦口感脆嫩，富含维生素C和膳食纤维，是夏季的常见蔬菜。'
  },
  {
    id: 'sijidou',
    name: '四季豆',
    category: 'fruit',
    seasonMonths: [5, 6, 7, 8, 9, 10],
    regions: ['north', 'northeast', 'northwest', 'northchina', 'east', 'central', 'southwest', 'south'],
    selectTips: '挑选豆荚饱满、颜色鲜绿、无虫眼、折断无筋的四季豆。',
    storageMethod: '装入保鲜袋冷藏可保存3-5天。',
    recipe: '干煸四季豆，四季豆炸至微皱后加入肉末、芽菜煸炒。',
    emoji: '🫛',
    description: '四季豆富含蛋白质和膳食纤维，烹饪时一定要彻底煮熟，防止食物中毒。'
  },
  {
    id: 'doujiao',
    name: '豆角',
    category: 'fruit',
    seasonMonths: [6, 7, 8, 9],
    regions: ['north', 'northeast', 'northwest', 'northchina', 'east', 'central', 'southwest', 'south'],
    selectTips: '挑选豆荚饱满、颜色翠绿、无虫眼、手感脆嫩的豆角，长短均匀的品质好。',
    storageMethod: '装入保鲜袋冷藏可保存3-5天，也可焯水后冷冻保存。',
    recipe: '豆角土豆炖肉，豆角切段与土豆、五花肉同炖，家常美味。',
    emoji: '🫛',
    description: '豆角是夏季的时令蔬菜，口感脆嫩，和四季豆一样需要彻底煮熟才能食用。'
  },
  {
    id: 'wandou',
    name: '豌豆',
    category: 'fruit',
    seasonMonths: [4, 5, 6],
    regions: ['north', 'northeast', 'northwest', 'northchina', 'east', 'central', 'southwest', 'south'],
    selectTips: '挑选豆荚饱满、颜色鲜绿、手感坚实、无发黑的豌豆，越新鲜越甜。',
    storageMethod: '带荚冷藏可保存3-5天，剥出的豌豆可冷冻保存1-2个月。',
    recipe: '豌豆炒虾仁，豌豆焯水后与虾仁同炒，清甜鲜美。',
    emoji: '🫛',
    description: '豌豆富含优质蛋白质和维生素C，口感清甜，春季的新鲜豌豆最为美味。'
  },
  {
    id: 'candou',
    name: '蚕豆',
    category: 'fruit',
    seasonMonths: [4, 5, 6],
    regions: ['east', 'south', 'central', 'southwest', 'northchina'],
    selectTips: '挑选豆荚饱满、颜色翠绿、无黑斑、手感坚实的蚕豆，新鲜蚕豆最好尽快食用。',
    storageMethod: '带荚冷藏可保存2-3天，剥出的蚕豆可焯水后冷冻。',
    recipe: '葱油蚕豆，蚕豆焯水后用葱花、盐、香油拌匀。',
    emoji: '🫛',
    description: '蚕豆富含蛋白质和膳食纤维，营养价值高，"立夏见三新"中就有蚕豆的身影。'
  },
  {
    id: 'yumi',
    name: '玉米',
    category: 'fruit',
    seasonMonths: [6, 7, 8, 9, 10],
    regions: ['north', 'northeast', 'northwest', 'northchina', 'east', 'central', 'southwest', 'south'],
    selectTips: '挑选苞叶鲜绿、玉米须黄褐色、玉米粒饱满有光泽、掐一下有浆的玉米。',
    storageMethod: '带苞叶冷藏可保存2-3天，也可煮熟后冷冻保存。',
    recipe: '玉米排骨汤，玉米切段与排骨同炖，汤甜香美。',
    emoji: '🌽',
    description: '玉米是粗粮中的保健佳品，富含膳食纤维和叶黄素，有"黄金作物"的美誉。'
  },
  {
    id: 'qiukui',
    name: '秋葵',
    category: 'fruit',
    seasonMonths: [6, 7, 8, 9, 10],
    regions: ['south', 'east', 'central', 'southwest', 'northchina'],
    selectTips: '挑选长度5-10厘米、颜色鲜绿、表面无损伤、手感有绒毛的秋葵，越小越嫩。',
    storageMethod: '装入保鲜袋冷藏可保存2-3天，不宜久存。',
    recipe: '白灼秋葵，秋葵焯水后蘸生抽、芥末食用，保留原汁原味。',
    emoji: '🫑',
    description: '秋葵富含黏液蛋白和果胶，有"蔬菜之王"的美誉，能保护肠胃、增强体力。'
  },
  {
    id: 'xianggu',
    name: '香菇',
    category: 'mushroom',
    seasonMonths: [10, 11, 12, 1, 2, 3],
    regions: ['east', 'south', 'central', 'southwest', 'northchina'],
    selectTips: '挑选菌盖厚实、边缘内卷、菌褶整齐、颜色深褐、有香气的香菇，干香菇香味更浓。',
    storageMethod: '新鲜香菇冷藏可保存3-5天，干香菇密封保存可放6-12个月。',
    recipe: '香菇油菜，香菇泡发后与油菜同炒，鲜香可口。',
    emoji: '🍄',
    description: '香菇被誉为"菇中之王"，富含香菇多糖，有提高免疫力、抗癌防癌的功效。'
  },
  {
    id: 'pinggu',
    name: '平菇',
    category: 'mushroom',
    seasonMonths: [9, 10, 11, 12, 1, 2, 3, 4],
    regions: ['north', 'northeast', 'northwest', 'northchina', 'east', 'central', 'southwest', 'south'],
    selectTips: '挑选菌盖完整、颜色灰白、边缘内卷、无异味、手感干爽的平菇。',
    storageMethod: '装入保鲜袋冷藏可保存3-5天。',
    recipe: '平菇炒肉片，平菇撕条与肉片同炒，鲜美嫩滑。',
    emoji: '🍄',
    description: '平菇口感嫩滑，富含多种氨基酸，有追风散寒、舒筋活络的功效。'
  },
  {
    id: 'jinzhengu',
    name: '金针菇',
    category: 'mushroom',
    seasonMonths: [9, 10, 11, 12, 1, 2, 3, 4, 5],
    regions: ['north', 'northeast', 'northwest', 'northchina', 'east', 'central', 'southwest', 'south'],
    selectTips: '挑选菌盖圆润、颜色淡黄、菌柄均匀、无异味、包装完整的金针菇。',
    storageMethod: '冷藏可保存3-5天，袋装的开袋后尽快食用。',
    recipe: '蒜蓉粉丝蒸金针菇，金针菇铺底，上面放粉丝和蒜蓉蒸熟。',
    emoji: '🍄',
    description: '金针菇被誉为"益智菇"，富含赖氨酸和精氨酸，对儿童智力发育有益。'
  },
  {
    id: 'xingbaogu',
    name: '杏鲍菇',
    category: 'mushroom',
    seasonMonths: [9, 10, 11, 12, 1, 2, 3],
    regions: ['north', 'northeast', 'northwest', 'northchina', 'east', 'central', 'southwest', 'south'],
    selectTips: '挑选菌柄粗壮、颜色乳白、表面光滑、无异味、手感坚实的杏鲍菇。',
    storageMethod: '冷藏可保存5-7天。',
    recipe: '杏鲍菇炒牛肉，杏鲍菇切片与牛肉同炒，口感如鲍鱼般鲜美。',
    emoji: '🍄',
    description: '杏鲍菇有"平菇王"的美誉，口感脆嫩，有杏仁和鲍鱼的香味，营养价值极高。'
  },
  {
    id: 'muer',
    name: '木耳',
    category: 'mushroom',
    seasonMonths: [7, 8, 9, 10],
    regions: ['northeast', 'northchina', 'central', 'southwest'],
    selectTips: '挑选颜色乌黑、有光泽、朵大均匀、无杂质、无异味的木耳，东北木耳品质最佳。',
    storageMethod: '干燥密封保存可放1-2年，泡发后冷藏可保存2-3天。',
    recipe: '木耳炒肉片，木耳泡发后与肉片同炒，口感爽脆。',
    emoji: '🍄',
    description: '木耳被誉为"素中之荤"，富含铁和膳食纤维，有清肺润肺、补血养颜的功效。'
  },
  {
    id: 'yiner',
    name: '银耳',
    category: 'mushroom',
    seasonMonths: [7, 8, 9, 10],
    regions: ['southwest', 'central', 'east', 'south'],
    selectTips: '挑选颜色微黄、朵大完整、有光泽、无异味、无杂质的银耳，过白可能是硫磺熏制。',
    storageMethod: '干燥密封保存可放1-2年，泡发后冷藏可保存2-3天。',
    recipe: '银耳莲子羹，银耳泡发后与莲子、红枣、冰糖慢炖，软糯香甜。',
    emoji: '🍄',
    description: '银耳被誉为"菌中之冠"，富含胶原蛋白和银耳多糖，有滋阴润肺、美容养颜的功效。'
  },
  {
    id: 'houtougu',
    name: '猴头菇',
    category: 'mushroom',
    seasonMonths: [8, 9, 10, 11],
    regions: ['northeast', 'northchina', 'east', 'southwest'],
    selectTips: '挑选外形完整、颜色金黄、菌刺均匀、无异味、手感干爽的猴头菇。',
    storageMethod: '干品密封保存可放6-12个月，鲜品冷藏可保存3-5天。',
    recipe: '猴头菇排骨汤，猴头菇泡发后与排骨慢炖，养胃滋补。',
    emoji: '🐵',
    description: '猴头菇是中国四大名菜之一，有"山珍猴头，海味燕窝"之称，有养胃健脾的功效。'
  },
  {
    id: 'zhusun',
    name: '竹荪',
    category: 'mushroom',
    seasonMonths: [6, 7, 8, 9],
    regions: ['southwest', 'south', 'central'],
    selectTips: '挑选颜色淡黄、菌裙完整、无异味、无杂质的竹荪，过白可能是硫磺熏制。',
    storageMethod: '干品密封保存可放6-12个月，泡发后尽快食用。',
    recipe: '竹荪鸡汤，竹荪泡发后加入鸡汤中，鲜美无比。',
    emoji: '🍄',
    description: '竹荪被誉为"雪裙仙子"、"菌中皇后"，口感脆嫩，有补气养阴、清热利湿的功效。'
  }
];

export const getVegetableById = (id: string): Vegetable | undefined => {
  return vegetables.find(v => v.id === id);
};

export const getVegetablesByCategory = (category: string): Vegetable[] => {
  if (category === 'all') return vegetables;
  return vegetables.filter(v => v.category === category);
};

export const getVegetablesByMonth = (month: number): Vegetable[] => {
  return vegetables.filter(v => v.seasonMonths.includes(month));
};

export const getVegetablesByRegion = (regionId: string): Vegetable[] => {
  return vegetables.filter(v => v.regions.includes(regionId));
};

export const getVegetablesByMonthAndRegion = (month: number, regionId: string): Vegetable[] => {
  return vegetables.filter(v => 
    v.seasonMonths.includes(month) && v.regions.includes(regionId)
  );
};

export default vegetables;
