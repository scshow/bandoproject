tailwind.config = {
  theme: {
    extend: {
      colors: {
        bando: {
          red: '#A81C24',
          darkRed: '#761118',
          deepRed: '#4B090E',
          gold: '#C59B27',
          lightGold: '#E8C568',
          canvas: '#FBF8F3',
          paper: '#F6F0E6',
          ink: '#2A1A14',
          muted: '#6E5A50',
          jade: '#1E6B52',
          frost: '#1D5B79'
        }
      },
      fontFamily: {
        sans: ['"Noto Sans TC"', 'sans-serif'],
        serif: ['"Noto Serif TC"', 'serif'],
      }
    }
  }
};

const STORAGE_KEY = 'ashui_bando_dual_mode_v8';
const ORDERS_STORAGE_KEY = 'ashui_bando_dual_orders_v1';
const HIGH_SCORE_KEY = 'ashui_bando_game_highscore_v1';
const CUSTOMER_ORDERS_KEY = 'ashui_bando_customer_orders_v1';

const NO_MODE_HEADER_TABS = new Set(['admin_login', 'team_intro', 'mini_game']);

const SHAPE_PROFILES = {
  platter_wide: { fitScale: 1.55, rotX: 24, rotY: -20, cameraYFactor: 0.24, distanceFactor: 0.92, yOffsetFactor: -0.02 },
  pot_tall: { fitScale: 1.35, rotX: 12, rotY: -24, cameraYFactor: 0.12, distanceFactor: 1.0, yOffsetFactor: 0 },
  fish_long: { fitScale: 1.52, rotX: 20, rotY: -28, cameraYFactor: 0.18, distanceFactor: 0.95, yOffsetFactor: -0.02 },
  box_compact: { fitScale: 1.45, rotX: 18, rotY: -22, cameraYFactor: 0.16, distanceFactor: 0.96, yOffsetFactor: 0 },
  bowl_round: { fitScale: 1.42, rotX: 22, rotY: -20, cameraYFactor: 0.2, distanceFactor: 0.96, yOffsetFactor: -0.02 }
};

const MENU_CATEGORIES = [
  {
    id: 'appetizer_platter', step: '第1道', title: '冷盤', auspicious: '冷盤開席・鴻運迎賓', icon: '🍖',
    dishes: [
      { id: 'app_1', name: '塊狀豬腳麵線', shortName: '豬腳麵線', shapeProfile: 'platter_wide', photo: '', model3d: './3D/Pork Trotter Noodles.glb', badge: '主廚實拍', accent: '#A81C24', artSymbol: '🍖', desc: '嚴選帶皮豬腳塊以老滷慢火燉煮至軟糯入味，搭配彈牙手工麵線、蒜泥與香菜提味，象徵添福添壽。', dietary: '葷食（豬肉）', price: 600 },
      { id: 'app_2', name: '五福冷盤', shortName: '五福冷盤', shapeProfile: 'platter_wide', photo: '', model3d: './3D/Cold Dishes.glb', badge: '海味雙拼', accent: '#B45309', artSymbol: '🦞', desc: '匯集鮮甜龍蝦沙拉、厚切野生烏魚子、新鮮生魚片、五味九孔鮑與鮮嫩八寶丸，五種山珍海味氣勢開場。', dietary: '葷食（海鮮）', price: 600 },
      { id: 'app_3', name: '五福冷盤2', shortName: '五福冷盤2', shapeProfile: 'platter_wide', photo: '', model3d: './3D/Cold Dishes.glb', badge: '炸物雙拼', accent: '#B45309', artSymbol: '🍤', desc: '集結五味九孔、八寶丸、蝦餅與蝦球、涼拌鳳爪及新鮮小卷，外酥內嫩、香脆開胃。', dietary: '葷食（冷盤／炸物）', price: 600 }
    ]
  },
  {
    id: 'seafood_soup', step: '第2道', title: '海鮮羹品', auspicious: '圓滿富足・湯濃情深', icon: '🍲',
    dishes: [
      { id: 'soup_1', name: '古早味魚翅肉羹', shortName: '古早味魚翅肉羹', shapeProfile: 'pot_tall', photo: '', model3d: './3D/Meat Thick Soup.glb', badge: '扁魚高湯', accent: '#A81C24', artSymbol: '🍲', desc: '以炸香扁魚與魚翅熬製大骨高湯，加入手打赤肉羹、脆筍絲、香菇絲、大白菜與蟹管肉，淋上黑醋鮮甜滑順。', dietary: '葷食（海鮮）', price: 500 },
      { id: 'soup_2', name: '素肉羹', shortName: '素肉羹', shapeProfile: 'pot_tall', photo: '', model3d: './3D/Meat Thick Soup.glb', badge: '蔬果清甜', accent: '#C59B27', artSymbol: '🥬', desc: '以鮮甜蔬果與乾香菇熬煮湯底，放入素肉條、筍絲、黑木耳、金針菇與紅蘿蔔絲，湯頭清甜爽口無負擔。', dietary: '素食', price: 500 }
    ]
  },
  {
    id: 'fresh_fish', step: '第3道', title: '傳統米糕', auspicious: '步步高升・家業興旺', icon: '🍚',
    dishes: [
      { id: 'fish_1', name: '鰻魚油飯', shortName: '鰻魚油飯', shapeProfile: 'fish_long', photo: '', model3d: './3D/Sticky Rice with Eel.glb', badge: '蒲燒鰻魚', accent: '#1D5B79', artSymbol: '🐟', desc: '以豬油煸香乾香菇、蝦米與肉絲拌炒長糯米，上方鋪滿蒲燒鰻魚片並撒上白芝麻，油香軟糯。', dietary: '葷食（海鮮）', price: 600 },
      { id: 'fish_2', name: '鹹蛋黃油飯', shortName: '鹹蛋黃油飯', shapeProfile: 'platter_wide', photo: '', model3d: './3D/Golden Sand Sticky Rice.glb', badge: '起沙蛋黃', accent: '#A81C24', artSymbol: '🥚', desc: '傳統古早味糯米油飯拌入香菇、魷魚丁與紅蔥酥，搭配整顆油潤起沙的烘烤鹹蛋黃，鹹香濃郁、層次豐富。', dietary: '葷食（蛋／海鮮）', price: 600 },
      { id: 'fish_3', name: '螃蟹油飯', shortName: '螃蟹油飯', shapeProfile: 'platter_wide', photo: '', model3d: './3D/Crab Sticky Rice.glb', badge: '爆卵紅蟳', accent: '#B45309', artSymbol: '🦀', desc: '嚴選飽滿爆卵紅蟳切塊鋪在麻油香菇糯米糕上大火蒸炊，蟹膏鮮甜精華滲入米粒中，海味十足。', dietary: '葷食（海鮮）', price: 700 }
    ]
  },
  {
    id: 'scallop_delicacy', step: '第4道', title: '大海鮮魚', auspicious: '年年有餘・鴻運當頭', icon: '🐟',
    dishes: [
      { id: 'scal_1', name: '清蒸活石斑', shortName: '清蒸活石斑', shapeProfile: 'fish_long', photo: '', model3d: './3D/Steamed fish.glb', badge: '古法破布子', accent: '#A81C24', artSymbol: '🐠', desc: '現流活石斑魚搭配古法醃製樹子（破布子）、嫩薑絲、青蔥絲與特調魚露清蒸，肉質細嫩彈牙、鮮甘回味。', dietary: '葷食（海鮮）', price: 300 },
      { id: 'scal_2', name: '特製豆酥鱸魚', shortName: '特製豆酥鱸魚', shapeProfile: 'fish_long', photo: '', model3d: './3D/Fish with Crispy Soybeans.glb', badge: '金黃豆酥', accent: '#1D5B79', artSymbol: '🐟', desc: '鮮嫩清蒸海鱸魚鋪滿以蒜末、薑末與黃豆酥小火慢炒至金黃酥香的豆酥，搭配蔥花提味，鹹香下飯。', dietary: '葷食（海鮮）', price: 400 }
    ]
  },
  {
    id: 'signature_dish', step: '第5道', title: '獨家菜餚', auspicious: '匠心獨具・宴席亮點', icon: '🍗',
    dishes: [
      { id: 'sig_1', name: '蟹肉三明治', shortName: '蟹肉三明治', shapeProfile: 'box_compact', photo: '', model3d: './3D/Sandwich.glb', badge: '經典炸點', accent: '#761118', artSymbol: '🥪', desc: '去邊吐司夾入鮮甜蟹管肉、火腿片、小黃瓜與特製沙拉醬，裹粉油炸至金黃酥脆，外酥內滑的辦桌經典點心。', dietary: '葷食（海鮮）', price: 450 },
      { id: 'sig_2', name: '鳳蜜燒雞', shortName: '鳳蜜燒雞', shapeProfile: 'box_compact', photo: '', model3d: './3D/Pineapple Chicken.glb', badge: '鳳梨蜜香', accent: '#761118', artSymbol: '🍗', desc: '嚴選全雞以秘製醬汁醃漬入味，融合鳳梨果香與香甜蜂蜜烘烤燒製，表皮油亮焦香、雞肉鮮嫩多汁。', dietary: '葷食（雞肉）', price: 600 }
    ]
  },
  {
    id: 'herbal_chicken', step: '第6道', title: '藥膳全雞', auspicious: '起家興業・元氣滿滿', icon: '🐓',
    dishes: [
      { id: 'chk_1', name: '藥膳雞湯', shortName: '藥膳雞湯', shapeProfile: 'pot_tall', photo: '', model3d: './3D/Medicinal Chicken Soup.glb', badge: '溫潤滋補', accent: '#B45309', artSymbol: '🍗', desc: '選用放山全雞搭配當歸、黃耆、川芎、紅棗與枸杞文火慢燉，藥香溫潤不苦澀，雞肉軟嫩、湯頭清甜滋補。', dietary: '葷食（雞肉）', price: 600 },
      { id: 'chk_2', name: '魚翅鮮菇雞湯', shortName: '魚翅鮮菇雞湯', shapeProfile: 'pot_tall', photo: '', model3d: './3D/Shark Fin and Chicken Soup.glb', badge: '菌菇鮮甜', accent: '#761118', artSymbol: '🐓', desc: '以整隻土雞搭配魚翅、巴西蘑菇、埔里乾香菇、杏鮑菇與干貝熬煮，菌菇香氣與雞湯鮮甜完美融合。', dietary: '葷食（雞肉）', price: 700 }
    ]
  },
  {
    id: 'rice_staple', step: '第7道', title: '肉品全集', auspicious: '大富大貴・豐潤圓滿', icon: '🥩',
    dishes: [
      { id: 'rice_1', name: '古法大封肉佐筍乾刈包', shortName: '大封肉刈包', shapeProfile: 'box_compact', photo: '', model3d: './3D/Pork belly.glb', badge: '琥珀老滷', accent: '#B45309', artSymbol: '🥩', desc: '嚴選三層五花封肉以醬油、冰糖與八角慢火滷至琥珀油亮，搭配古早味筍乾、酸菜、花生粉與鬆軟刈包皮。', dietary: '葷食（豬肉）', price: 600 },
      { id: 'rice_2', name: '古法蹄膀筍乾', shortName: '古法蹄膀筍乾', shapeProfile: 'box_compact', photo: '', model3d: './3D/pork hock.glb', badge: '膠質豐潤', accent: '#A81C24', artSymbol: '🍖', desc: '整顆豬蹄膀先炸後滷鎖住膠質，外皮Q彈軟糯、瘦肉不柴，底層鋪滿吸飽滷汁的脆嫩桂竹筍乾，濃郁下飯。', dietary: '葷食（豬肉）', price: 600 }
    ]
  },
  {
    id: 'stew_pot', step: '第8道', title: '蝦品全集', auspicious: '福壽安康・闔家團圓', icon: '🦐',
    dishes: [
      { id: 'pot_1', name: '美乃滋白蝦', shortName: '美乃滋白蝦', shapeProfile: 'bowl_round', photo: '', model3d: './3D/Mayonnaise Shrimp.glb', badge: '香甜沙拉', accent: '#1D5B79', artSymbol: '🍤', desc: '肥美大白蝦開背酥炸至外脆內彈，裹上香甜微酸的特調美乃滋沙拉醬，搭配鳳梨塊與彩色巧克力米點綴。', dietary: '葷食（海鮮）', price: 400 },
      { id: 'pot_2', name: '鹽焗蝦', shortName: '鹽焗蝦', shapeProfile: 'bowl_round', photo: '', model3d: './3D/Salted Shrimp.glb', badge: '海鹽鎖鮮', accent: '#A81C24', artSymbol: '🦐', desc: '嚴選鮮活大白蝦以粗海鹽、花椒粒、薑片與米酒高溫乾焗，完整鎖住蝦肉原汁甜味，肉質緊實彈牙。', dietary: '葷食（海鮮）', price: 400 }
    ]
  },
  {
    id: 'abalone_dish', step: '第9道', title: '燉品湯鍋', auspicious: '福壽安康・闔家團圓', icon: '🏺',
    dishes: [
      { id: 'aba_1', name: '奶香燴干貝', shortName: '奶香燴干貝', shapeProfile: 'bowl_round', photo: '', model3d: './3D/Creamy Scallops.glb', badge: '滑順白醬', accent: '#761118', artSymbol: '🦪', desc: '飽滿生食級大干貝香煎鎖鮮，佐以鮮奶油、雞高湯與奶油熬製的滑順白醬，搭配翠綠西蘭花與紅椒丁燴煮。', dietary: '葷食（海鮮）', price: 600 },
      { id: 'aba_2', name: '御品干貝鮑魚佛跳牆', shortName: '鮑魚佛跳牆', shapeProfile: 'pot_tall', photo: '', model3d: './3D/Buddha Jumps Over the Wall.glb', badge: '山珍海味', accent: '#4B090E', artSymbol: '👑', desc: '匯集九孔鮑魚、干貝、海參、豬腳筋、排骨酥、大甲芋頭、栗子與鵪鶉蛋，多款山珍海味入甕慢煨，湯濃料豐。', dietary: '葷食（海陸）', price: 650 }
    ]
  },
  {
    id: 'roast_platter', step: '第10道', title: '四季鮮果', auspicious: '開花結果・完美圓滿', icon: '🍉',
    dishes: [
      { id: 'rst_1', name: '四合一鮮果拼盤', shortName: '四合一鮮果拼盤', shapeProfile: 'platter_wide', photo: '', model3d: './3D/Four kinds of fruit.glb', badge: '四款當季果', accent: '#A81C24', artSymbol: '🍍', desc: '精選四款台灣當季產地鮮果，現切冰鎮精緻擺盤，果香清甜、爽口解膩。', dietary: '全素／水果', price: 400 },
      { id: 'rst_2', name: '八合一寶島當季鮮果拼盤', shortName: '八合一寶島當季鮮果拼盤', shapeProfile: 'platter_wide', photo: '', model3d: './3D/Eight kinds of fruit.glb', badge: '八款寶島果', accent: '#A81C24', artSymbol: '🍉', desc: '嚴選西瓜、鳳梨、蓮霧、芭樂、哈密瓜等多款寶島當季鮮果，豐富配色現切冰鎮，清甜解膩。', dietary: '全素／水果', price: 600 }
    ]
  },
  {
    id: 'dimsum_sweet', step: '第11道', title: '極品鴨肉', auspicious: '極品鴨肉・味美香醇', icon: '🦆',
    dishes: [
      { id: 'sweet_1', name: '極品鴨肉', shortName: '極品鴨肉', shapeProfile: 'bowl_round', photo: '', model3d: './3D/Crispy Fried Duck.glb', badge: '秘製滷燻', accent: '#A81C24', artSymbol: '🦆', desc: '嚴選肥美全鴨以老滷與秘製香料慢火滷製或煙燻入味，外皮油亮微焦、肉質鮮嫩多汁，佐以嫩薑絲與特製沾醬。', dietary: '葷食（鴨肉）', price: 500 }
    ]
  },
  {
    id: 'fresh_fruit', step: '第12道', title: '甜品', auspicious: '甜味收場・圓滿甜蜜', icon: '🍨',
    dishes: [
      { id: 'fruit_1', name: '冰品', shortName: '冰品', shapeProfile: 'bowl_round', photo: '', model3d: './3D/ice.glb', badge: '沁涼收尾', accent: '#1E6B52', artSymbol: '🍨', desc: '精選古早味芋頭冰、紅豆牛奶冰或品牌香草冰淇淋杯，沁涼香甜、清爽解膩，為整場宴席畫下完美句點。', dietary: '甜品／冰品', price: 400 }
    ]
  }
];

const FROZEN_3D_SIZE_PROFILES = {
  platter_wide: { fitScale: 1.4, rotX: 24, rotY: -20, cameraYFactor: 0.24, distanceFactor: 0.98, yOffsetFactor: -0.02 },
  pot_tall: { fitScale: 1.22, rotX: 12, rotY: -24, cameraYFactor: 0.12, distanceFactor: 1.06, yOffsetFactor: 0 },
  fish_long: { fitScale: 1.38, rotX: 20, rotY: -28, cameraYFactor: 0.18, distanceFactor: 1.0, yOffsetFactor: -0.02 },
  box_compact: { fitScale: 1.32, rotX: 18, rotY: -22, cameraYFactor: 0.16, distanceFactor: 1.02, yOffsetFactor: 0 },
  bowl_round: { fitScale: 1.3, rotX: 22, rotY: -20, cameraYFactor: 0.2, distanceFactor: 1.02, yOffsetFactor: -0.02 }
};

function getFrozenShapeProfile(profileKey) {
  return FROZEN_3D_SIZE_PROFILES[profileKey] || FROZEN_3D_SIZE_PROFILES.box_compact;
}

function getFrozenArtSymbol(item) {
  if (item && item.artSymbol) return item.artSymbol;
  const text = `${item?.name || ''} ${item?.shortName || ''}`;
  if (text.includes('佛跳牆')) return '🏺';
  if (text.includes('封肉') || text.includes('蹄膀')) return '🍖';
  if (text.includes('油飯') || text.includes('米糕')) return '🍚';
  if (text.includes('雞湯') || text.includes('雞')) return '🐓';
  if (text.includes('羹')) return '🍲';
  if (text.includes('八寶丸') || text.includes('丸')) return '🍢';
  if (text.includes('鴨')) return '🦆';
  if (text.includes('魚')) return '🐟';
  if (text.includes('蝦')) return '🦐';
  return '🍽️';
}

const FROZEN_PRODUCTS = [
  { id: 'frz_1', step: '第1道', shortName: '干貝鮑魚佛跳牆', tag: '年節熱銷', artSymbol: '🏺', shapeProfile: 'pot_tall', name: '干貝鮑魚佛跳牆', model3d: './3D/Buddha Jumps Over the Wall.glb', desc: '匯集九孔鮑魚、干貝、豬腳筋、排骨酥與芋頭，多款食材入甕慢煨，解凍覆熱即可上桌。', price: 650 },
  { id: 'frz_2', step: '第2道', shortName: '古法大封肉', tag: '古法老滷', artSymbol: '🍖', shapeProfile: 'box_compact', name: '古法大封肉＋筍乾冷凍組', model3d: './3D/Pork belly.glb', desc: '琥珀油亮古早味滷封肉搭配脆嫩筍乾，醬香濃郁、肥而不膩。', price: 600 },
  { id: 'frz_3', step: '第3道', shortName: '古法大蹄膀筍乾', tag: '古法老滷', artSymbol: '🍖', shapeProfile: 'box_compact', name: '古法大蹄膀筍乾冷凍組', model3d: './3D/pork hock.glb', desc: '琥珀油亮古早味滷蹄膀搭配脆嫩筍乾，膠質豐潤、醬香入味。', price: 600 },
  { id: 'frz_4', step: '第4道', shortName: '鰻魚油飯', tag: '蒲燒鰻魚', artSymbol: '🍚', shapeProfile: 'platter_wide', name: '鰻魚油飯', model3d: './3D/Sticky Rice with Eel.glb', desc: '以豬油煸香乾香菇、蝦米與肉絲拌炒長糯米，上方鋪滿蒲燒鰻魚片並撒上白芝麻，油香軟糯。', price: 600 },
  { id: 'frz_5', step: '第5道', shortName: '蒜頭雞湯', tag: '滋補湯品', artSymbol: '🐓', shapeProfile: 'pot_tall', name: '蒜頭雞湯', model3d: './3D/Medicinal Chicken Soup.glb', desc: '放山全雞加入蒜頭、紅棗與枸杞慢燉，湯頭清甜回甘，全家滋補首選。', price: 600 },
  { id: 'frz_6', step: '第6道', shortName: '古早味魚翅肉羹', tag: '鮮美海味', artSymbol: '🍲', shapeProfile: 'pot_tall', name: '古早味魚翅肉羹冷凍調理包', model3d: './3D/Meat Thick Soup.glb', desc: '以扁魚與蝦米熬製大骨高湯，搭配鮮嫩肉羹與筍絲香菇，重現辦桌經典羹湯。', price: 500 },
  { id: 'frz_7', step: '第7道', shortName: '魚翅鮮菇雞湯', tag: '滋補湯品', artSymbol: '🐓', shapeProfile: 'pot_tall', name: '魚翅鮮菇雞湯', model3d: './3D/Shark Fin and Chicken Soup.glb', desc: '以整隻土雞搭配魚翅、杏鮑菇與干貝熬煮，菌菇香氣與雞湯鮮甜完美融合。', price: 700 },
  { id: 'frz_8', step: '第8道', shortName: '鮮嫩八寶丸', tag: '古早味靈魂', artSymbol: '🍢', shapeProfile: 'box_compact', name: '鮮嫩八寶丸', model3d: './3D/Ba-wan.glb', spec: '15入 / 盒', desc: '外酥內嫩，是傳統辦桌必吃的一道下酒菜。', price: 300 },
  { id: 'frz_9', step: '第9道', shortName: '極品香酥鴨', tag: '秘製滷燻', artSymbol: '🦆', shapeProfile: 'pot_tall', name: '極品香酥鴨', model3d: './3D/Crispy Fried Duck.glb', desc: '嚴選肥美全鴨以老滷與秘製香料慢火滷製或煙燻入味，外皮油亮微焦、肉質鮮嫩多汁，佐以嫩薑絲與特製沾醬。', price: 500 }
].map(item => ({
  ...item,
  artSymbol: getFrozenArtSymbol(item)
}));

const GAME_DISH_POOL = [
  { id: 'g_pork', name: '古早味封肉', icon: '🍖' },
  { id: 'g_soup', name: '八寶海鮮羹', icon: '🍲' },
  { id: 'g_fish', name: '清蒸活石斑', icon: '🐟' },
  { id: 'g_chicken', name: '脆皮放山全雞', icon: '🍗' },
  { id: 'g_rice', name: '櫻花蝦米糕', icon: '🍚' },
  { id: 'g_sweet', name: '花好月圓湯圓', icon: '🍡' }
];

const defaultDate = new Date();
defaultDate.setDate(defaultDate.getDate() + 14);
const defaultDeliveryDate = new Date();
defaultDeliveryDate.setDate(defaultDeliveryDate.getDate() + 5);

let appState = {
  serviceMode: 'banquet',
  hasUserChosenMode: false,
  activeTab: 'team_intro',
  activeCourseId: MENU_CATEGORIES[0].id,
  previewDishId: MENU_CATEGORIES[0].dishes[0].id,
  frozenPreviewId: 'frz_1',
  hasVisitedMenuSelectOnce: false,
  dish3DRotX: 24,
  dish3DRotY: -20,
  dish3DAutoSpin: true,

  banquet: {
    customerName: '',
    customerPhone: '',
    customerLine: '',
    eventDate: defaultDate.toISOString().split('T')[0],
    banquetTime: '午宴 12:00 開席',
    banquetType: '結婚喜宴',
    tableCount: 10,
    budgetMode: 'perTable',
    budgetAmount: 14000,
    venueType: '自家門口/巷弄搭棚',
    venueAddress: '',
    noBeef: true,
    noLamb: false,
    seafoodAllergyNote: '',
    needVegetarianTable: false,
    vegetarianTableCount: 1,
    selectedDishes: {}
  },

  frozen: {
    recipientName: '',
    recipientPhone: '',
    deliveryDate: defaultDeliveryDate.toISOString().split('T')[0],
    deliverySlot: '不指定時段',
    deliveryAddress: '',
    storageNote: '管理室代收，到貨請電話通知',
    lineId: '',
    boxCount: 1,
    itemQuantities: {
      frz_1: 0, frz_2: 0, frz_3: 0,
      frz_4: 0, frz_5: 0, frz_6: 0,
      frz_7: 0, frz_8: 0, frz_9: 0
    }
  },

  isAdminLoggedIn: false,
  adminUser: '',
  editingOrderId: null
};

let gameState = {
  status: 'idle',
  timeLeft: 30,
  score: 0,
  combo: 0,
  bestScore: 0,
  targetDish: GAME_DISH_POOL[0],
  choices: []
};

let adminStatsMode = 'banquet';

window.DEFAULT_BACKEND_ORDERS = [];
let activeSellerOrderId = null;
let rejectingOrderId = null;
let expandedCustomerOrderIds = {};
let customerOrderFilterMode = 'current';

function getEffectiveCustomerOrderFilter() {
  if (customerOrderFilterMode === 'banquet' || customerOrderFilterMode === 'frozen' || customerOrderFilterMode === 'all') {
    return customerOrderFilterMode;
  }
  return appState.serviceMode === 'frozen' ? 'frozen' : 'banquet';
}

window.setCustomerOrderFilterMode = function (mode) {
  if (!['current', 'all', 'banquet', 'frozen'].includes(mode)) return;
  customerOrderFilterMode = mode;
  renderCurrentTabView();
};

let spinIntervalId = null;
let gameTimerId = null;
let dishThreeCtx = null;
let savedCourseTabsScrollLeft = 0;
let userPausedSpin = false;

function isNoModeHeaderTab(tabName) {
  return NO_MODE_HEADER_TABS.has(tabName);
}

function stopGameTimer() {
  if (gameTimerId) {
    clearInterval(gameTimerId);
    gameTimerId = null;
  }
}

function getShapeProfile(profileKey) {
  return SHAPE_PROFILES[profileKey] || SHAPE_PROFILES.box_compact;
}

function applyShapeProfileToState(profileKey) {
  const profile = getShapeProfile(profileKey);
  appState.dish3DRotX = profile.rotX;
  appState.dish3DRotY = profile.rotY;
}

function resetMenuToFirstCourse() {
  const firstCat = MENU_CATEGORIES[0];
  if (!firstCat) return;
  appState.activeCourseId = firstCat.id;
  appState.previewDishId = appState.banquet.selectedDishes[firstCat.id] || (firstCat.dishes[0] && firstCat.dishes[0].id);
  savedCourseTabsScrollLeft = 0;
}

function captureCourseTabsScroll() {
  const bar = document.getElementById('course-tabs-bar');
  if (bar) savedCourseTabsScrollLeft = bar.scrollLeft;
}

function restoreCourseTabsScroll(activeBtnId = '') {
  const bar = document.getElementById('course-tabs-bar');
  if (!bar) return;

  bar.scrollLeft = savedCourseTabsScrollLeft;
  if (activeBtnId) {
    const btn = document.getElementById(activeBtnId);
    if (btn) btn.scrollIntoView({ behavior: 'auto', block: 'nearest', inline: 'nearest' });
  }
}

function disposeDishThreeViewer() {
  if (dishThreeCtx?.rafId) cancelAnimationFrame(dishThreeCtx.rafId);
  if (dishThreeCtx?.resizeObserver) dishThreeCtx.resizeObserver.disconnect();
  if (dishThreeCtx?.renderer) dishThreeCtx.renderer.dispose();
  dishThreeCtx = null;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message, icon = '✅') {
  const cleanMsg = message === '已複製 LINE 預約文字' ? '已複製文字' : message;
  const box = document.getElementById('toast-notification');
  const msgEl = document.getElementById('toast-message');
  const iconEl = document.getElementById('toast-icon');
  if (!box || !msgEl || !iconEl) return;

  iconEl.textContent = icon;
  msgEl.textContent = cleanMsg;
  box.classList.remove('opacity-0', '-translate-y-2');
  box.classList.add('opacity-100', 'translate-y-0');

  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    box.classList.remove('opacity-100', 'translate-y-0');
    box.classList.add('opacity-0', '-translate-y-2');
  }, 2400);
}

function loadGameHighScore() {
  try {
    const val = parseInt(localStorage.getItem(HIGH_SCORE_KEY), 10);
    if (!Number.isNaN(val) && val > 0) gameState.bestScore = val;
  } catch (e) { console.warn(e); }
}

function saveGameHighScore(score) {
  try { localStorage.setItem(HIGH_SCORE_KEY, String(score)); } catch (e) { console.warn(e); }
}

window.getBackendOrders = function () {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (raw !== null) {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter(o => o && typeof o === 'object') : [];
    }
  } catch (e) {
    console.warn(e);
  }
  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([]));
  return [];
};

function saveBackendOrders(orders) {
  try {
    const safeList = Array.isArray(orders) ? orders.filter(o => o && typeof o === 'object') : [];
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(safeList));
  } catch (e) { console.warn(e); }
}

window.getCustomerOrders = function () {
  try {
    const raw = localStorage.getItem(CUSTOMER_ORDERS_KEY);
    if (raw !== null) {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter(o => o && typeof o === 'object') : [];
    }
  } catch (e) {
    console.warn(e);
  }
  return [];
};

window.saveCustomerOrderRecord = function (record) {
  if (!record || typeof record !== 'object') return;
  const list = window.getCustomerOrders();
  list.unshift(record);
  try {
    localStorage.setItem(CUSTOMER_ORDERS_KEY, JSON.stringify(list));
  } catch (e) {
    console.warn(e);
  }
};

function syncOrderStatusToCustomer(updatedOrder) {
  if (!updatedOrder || !updatedOrder.orderId) return;
  const custOrders = window.getCustomerOrders();
  const idx = custOrders.findIndex(o => o.orderId === updatedOrder.orderId);
  if (idx !== -1) {
    custOrders[idx] = {
      ...custOrders[idx],
      ...updatedOrder
    };
    try {
      localStorage.setItem(CUSTOMER_ORDERS_KEY, JSON.stringify(custOrders));
    } catch (e) {
      console.warn(e);
    }
  }
}

window.clearCustomerOrders = function () {
  try {
    localStorage.setItem(CUSTOMER_ORDERS_KEY, JSON.stringify([]));
  } catch (e) {
    console.warn(e);
  }
  expandedCustomerOrderIds = {};
  renderCurrentTabView();
  renderNavigationAndBadges();
  showToast('已清空本機訂購紀錄', '🗑️');
};

window.copySpecificCustomerOrder = async function (orderId) {
  const custOrders = window.getCustomerOrders();
  const backendOrders = window.getBackendOrders();
  const co = custOrders.find(o => o.orderId === orderId);
  const bo = backendOrders.find(o => o.orderId === orderId);
  const target = co && bo ? { ...co, ...bo } : (co || bo);
  if (!target) return;

  const text = target.fullSummaryText || [
    '【家家藝術外燴團隊｜歷史訂單確認單】',
    `訂單編號：${target.orderId}`,
    `聯絡資訊：${target.customerTitle || ''}`,
    `時間與規模：${target.scheduleInfo || ''}`,
    `地點：${target.locationInfo || ''}`,
    `訂購內容：${target.summaryText || ''}`,
    `預估總額：$${Number(target.grandTotal || 0).toLocaleString()}`
  ].join('\n');

  try {
    await navigator.clipboard.writeText(text);
    showToast(`已複製訂單 ${orderId} 明細`, '📋');
  } catch (e) {
    showToast('複製失敗，請手動選取文字', '⚠️');
  }
};

window.toggleCustomerOrderAccordion = function (orderId) {
  expandedCustomerOrderIds[orderId] = !expandedCustomerOrderIds[orderId];
  renderCurrentTabView();
};

function loadStateFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      appState = {
        ...appState,
        ...parsed,
        hasUserChosenMode: !!parsed.hasUserChosenMode,
        frozenPreviewId: parsed.frozenPreviewId || 'frz_1',
        hasVisitedMenuSelectOnce: !!parsed.hasVisitedMenuSelectOnce,
        editingOrderId: parsed.editingOrderId || null,
        banquet: {
          ...appState.banquet,
          ...(parsed.banquet || {}),
          selectedDishes: {
            ...appState.banquet.selectedDishes,
            ...((parsed.banquet && parsed.banquet.selectedDishes) || {})
          }
        },
        frozen: {
          ...appState.frozen,
          ...(parsed.frozen || {}),
          itemQuantities: {
            ...appState.frozen.itemQuantities,
            ...((parsed.frozen && parsed.frozen.itemQuantities) || {})
          }
        }
      };
    }
  } catch (e) { console.warn(e); }
}

function saveStateToStorage() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(appState)); } catch (e) { console.warn(e); }
}

function calculateBanquetTotals() {
  const b = appState.banquet;
  let perTablePrice = 0;
  let selectedCount = 0;

  MENU_CATEGORIES.forEach(cat => {
    const dishId = b.selectedDishes[cat.id];
    if (dishId) {
      const dish = cat.dishes.find(d => d.id === dishId);
      if (dish) {
        selectedCount++;
        perTablePrice += dish.price;
      }
    }
  });

  const tableCount = Math.max(1, parseInt(b.tableCount, 10) || 1);
  const budgetMode = b.budgetMode === 'total' ? 'total' : 'perTable';
  const rawBudget = Math.max(0, parseInt(b.budgetAmount, 10) || 0);

  const perTableBudget = budgetMode === 'total'
    ? Math.floor(rawBudget / tableCount)
    : rawBudget;

  const totalBudget = budgetMode === 'total'
    ? rawBudget
    : perTableBudget * tableCount;

  const dishesTotal = perTablePrice * tableCount;

  let recommendedCourses = MENU_CATEGORIES.length;
  if (perTableBudget > 0 && perTableBudget < 9000) {
    recommendedCourses = 8;
  } else if (perTableBudget > 0 && perTableBudget < 12500) {
    recommendedCourses = 10;
  }

  const hasBudget = totalBudget > 0;
  const perTableDiff = perTablePrice - perTableBudget;
  const totalDiff = dishesTotal - totalBudget;
  const isOverBudget = hasBudget && totalDiff > 0;

  return {
    selectedCount,
    totalCourses: MENU_CATEGORIES.length,
    recommendedCourses,
    perTablePrice,
    tableCount,
    budgetMode,
    rawBudget,
    perTableBudget,
    totalBudget,
    hasBudget,
    perTableDiff,
    totalDiff,
    isOverBudget,
    dishesTotal,
    grandTotal: dishesTotal
  };
}

function calculateFrozenTotals() {
  const f = appState.frozen;
  let itemsSubtotal = 0;
  let totalUnits = 0;

  FROZEN_PRODUCTS.forEach(prod => {
    const qty = Math.max(0, parseInt(f.itemQuantities[prod.id], 10) || 0);
    totalUnits += qty;
    itemsSubtotal += prod.price * qty;
  });

  const boxCount = Math.max(1, parseInt(f.boxCount, 10) || 1);
  const shippingFee = itemsSubtotal >= 3500 || itemsSubtotal === 0 ? 0 : 290 * boxCount;

  return {
    totalUnits,
    boxCount,
    itemsSubtotal,
    shippingFee,
    grandTotal: itemsSubtotal + shippingFee
  };
}

function switchServiceMode(mode) {
  if (mode !== 'banquet' && mode !== 'frozen') return;

  if (typeof pauseAutoSpinTimer === 'function') pauseAutoSpinTimer();
  if (typeof disposeDishThreeViewer === 'function') disposeDishThreeViewer();
  if (typeof stopFlipGameTimers === 'function') stopFlipGameTimers();
  if (typeof stopGameTimer === 'function') stopGameTimer();

  appState.serviceMode = mode;
  appState.hasUserChosenMode = true;
  customerOrderFilterMode = 'current';

  if (
    appState.activeTab === 'mini_game' ||
    appState.activeTab === 'team_intro' ||
    appState.activeTab === 'admin_login'
  ) {
    appState.activeTab = 'customer_info';
  }

  if (typeof saveStateToStorage === 'function') saveStateToStorage();
  if (typeof syncTeamIntroNavVisibility === 'function') syncTeamIntroNavVisibility();
  if (typeof renderNavigationAndBadges === 'function') renderNavigationAndBadges();
  if (typeof renderCurrentTabView === 'function') renderCurrentTabView();

  if (typeof showToast === 'function') {
    showToast(
      mode === 'banquet' ? '已回到「訂購一桌菜色」模式' : '已回到「冷凍宅配服務」模式',
      mode === 'banquet' ? '🍽️' : '🧊'
    );
  }
}

function renderModeSwitchUI() {
  const btnBanquet = document.getElementById('mode-btn-banquet');
  const btnFrozen = document.getElementById('mode-btn-frozen');
  if (!btnBanquet || !btnFrozen) return;

  const unselectedClass =
    'px-4 py-2 rounded-xl text-xs sm:text-sm font-serif font-bold transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer bg-transparent text-amber-100/80 hover:text-white shadow-none';

  if (isNoModeHeaderTab(appState.activeTab)) {
    btnBanquet.className = unselectedClass;
    btnFrozen.className = unselectedClass;
    return;
  }

  if (appState.serviceMode === 'banquet') {
    btnBanquet.className =
      'px-4 py-2 rounded-xl text-xs sm:text-sm font-serif font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer bg-bando-lightGold text-bando-ink shadow';
    btnFrozen.className = unselectedClass;
  } else {
    btnBanquet.className = unselectedClass;
    btnFrozen.className =
      'px-4 py-2 rounded-xl text-xs sm:text-sm font-serif font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer bg-sky-200 text-slate-900 shadow';
  }
}

function syncTeamIntroNavVisibility() {
  const navBar = document.getElementById('top-nav-bar');
  if (navBar) {
    navBar.classList.toggle('hidden', isNoModeHeaderTab(appState.activeTab));
  }
  renderModeSwitchUI();
}

function appendMyOrdersTabButton(tabBar) {
  if (!tabBar || document.getElementById('nav-tab-my-orders')) return;
  const isBanquet = appState.serviceMode === 'banquet';
  const currentMode = isBanquet ? 'banquet' : 'frozen';
  const isActive = appState.activeTab === 'my_orders';

  const count = window.getCustomerOrders().filter(
    o => o && typeof o === 'object' && getOrderServiceType(o) === currentMode
  ).length;

  const btn = document.createElement('button');
  btn.id = 'nav-tab-my-orders';
  btn.type = 'button';
  btn.onclick = function () { switchTab('my_orders'); };
  btn.className = isBanquet
    ? `shrink-0 whitespace-nowrap cursor-pointer px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 ${isActive ? 'bg-bando-red text-white' : 'text-bando-ink/80 hover:text-bando-red hover:bg-amber-100/60'}`
    : `shrink-0 whitespace-nowrap cursor-pointer px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 ${isActive ? 'bg-bando-frost text-white' : 'text-bando-ink/80 hover:text-bando-frost hover:bg-sky-100/60'}`;

  btn.innerHTML = `
    <span>🧾</span>
    <span>訂購紀錄</span>
    ${count > 0 ? `<span class="px-1.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold leading-none ${isActive ? 'bg-white text-bando-ink' : 'bg-amber-200/80 text-bando-ink'}">${count}</span>` : ''}
  `;
  tabBar.appendChild(btn);
}

function syncFloatingGameButton() {
  const countEl = document.getElementById('floating-progress-count');
  const totalEl = document.getElementById('floating-progress-total');
  const badgeEl = document.getElementById('floating-game-badge');
  const isGameActive = appState.activeTab === 'mini_game';

  if (countEl) {
    countEl.textContent = isGameActive ? '正在遊玩小遊戲' : '互動小遊戲';
  }
  if (totalEl) {
    totalEl.textContent = gameState.bestScore > 0
      ? `最高紀錄 ${gameState.bestScore} 分`
      : '點擊前往挑戰';
  }
  if (badgeEl) {
    badgeEl.textContent = isGameActive ? '🎮 遊戲中' : '🎮 玩小遊戲';
  }
}

function renderNavigationAndBadges() {
  const tabBar = document.getElementById('main-tab-bar');
  const isBanquet = appState.serviceMode === 'banquet';

  if (tabBar) {
    if (isBanquet) {
      const bTotals = calculateBanquetTotals();
      const navTabs = [
        { id: 'customer_info', label: '顧客資料', icon: '📝' },
        { id: 'menu_select', label: '菜色選擇', icon: '🍖' },
      ];

      tabBar.innerHTML = navTabs.map(t => {
        const isActive = appState.activeTab === t.id;
        return `
          <button type="button" onclick="switchTab('${t.id}')"
            class="shrink-0 whitespace-nowrap cursor-pointer px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5
            ${isActive ? 'bg-bando-red text-white' : 'text-bando-ink/80 hover:text-bando-red hover:bg-amber-100/60'}">
            <span>${t.icon}</span>
            <span>${t.label}</span>
          </button>
        `;
      }).join('');

      const navProgressEl = document.getElementById('nav-progress-text');
      if (navProgressEl) {
        navProgressEl.textContent = bTotals.grandTotal > 0
          ? `確認單 $${bTotals.grandTotal.toLocaleString()}`
          : '確認單';
      }
    } else {
      const fTotals = calculateFrozenTotals();
      const navTabs = [
        { id: 'customer_info', label: '收件資料', icon: '📦' },
        { id: 'mode_options', label: '冷凍品項', icon: '🧊' },
      ];

      tabBar.innerHTML = navTabs.map(t => {
        const isActive = appState.activeTab === t.id;
        return `
          <button type="button" onclick="switchTab('${t.id}')"
            class="shrink-0 whitespace-nowrap cursor-pointer px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5
            ${isActive ? 'bg-bando-frost text-white' : 'text-bando-ink/80 hover:text-bando-frost hover:bg-sky-100/60'}">
            <span>${t.icon}</span>
            <span>${t.label}</span>
          </button>
        `;
      }).join('');

      const navProgressEl = document.getElementById('nav-progress-text');
      if (navProgressEl) {
        navProgressEl.textContent = `宅配單 $${fTotals.grandTotal.toLocaleString()}`;
      }
    }

    appendMyOrdersTabButton(tabBar);
  }

  syncFloatingGameButton();
  syncTeamIntroNavVisibility();
}

function getCustomerNoticeBoxHTML(compact = false) {
  return `
    <div class="rounded-2xl bg-amber-50/95 border border-bando-gold/60 ${compact ? 'p-3.5 text-xs' : 'p-4 sm:p-5 text-xs sm:text-sm'} text-bando-ink space-y-2 shadow-2xs">
      <div class="flex items-center justify-between flex-wrap gap-2">
        <div class="font-serif font-black text-bando-red flex items-center gap-1.5">
          <span>📢</span>
          <span>預約與溝通重要提醒</span>
        </div>
        <a href="https://line.me/R/ti/p/@630skwna" target="_blank" rel="noopener noreferrer"
          class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#06C755] hover:bg-[#05b34c] text-white font-bold text-xs transition">
          <span>💬</span>
          <span>立即加入官方 LINE</span>
        </a>
      </div>
      <ul class="space-y-1.5 text-bando-ink/90 leading-relaxed pl-1">
        <li class="flex items-start gap-1.5">
          <span class="text-bando-red font-bold shrink-0">•</span>
          <span><strong>務必加入官方 LINE 並填清楚 LINE ID</strong>：加入官方 LINE 後可與團隊一對一討論與調整細節，留資料時請務必將 <strong>LINE ID</strong> 填寫清楚，方便我們聯繫您。</span>
        </li>
        <li class="flex items-start gap-1.5">
          <span class="text-bando-red font-bold shrink-0">•</span>
          <span><strong>料理依預算彈性調整・圖片僅供參考</strong>：實際料理內容與份量會依您的<strong>預估價格</strong>或<strong>實際辦桌金額</strong>做調整，網頁圖片與 3D 展示僅供參考。</span>
        </li>
      </ul>
    </div>
  `;
}

function getEditingBannerHTML() {
  if (!appState.editingOrderId) return '';
  return `
    <div id="editing-order-banner" class="rounded-2xl bg-indigo-50 border border-indigo-300 px-4 py-3 text-xs sm:text-sm text-indigo-950 flex flex-wrap items-center justify-between gap-2">
      <div>
        <strong>✏️ 正在編輯訂單：${escapeHtml(appState.editingOrderId)}</strong>
        <span class="text-indigo-800/90 ml-1">修改完成後按「送出預約給團隊」，將會覆蓋原本那筆訂單並同步更新賣家後台。</span>
      </div>
      <button type="button" onclick="cancelEditingOrder()"
        class="px-3 py-1 rounded-lg bg-white border border-indigo-300 text-indigo-900 text-xs font-bold hover:bg-indigo-100 cursor-pointer">
        取消編輯
      </button>
    </div>
  `;
}

function injectPageNotices() {
  const container = document.getElementById('app-view-container');
  if (!container) return;

  if (appState.activeTab === 'customer_info') {
    const form = container.querySelector('form');
    if (form && !document.getElementById('custom-customer-notice')) {
      const noticeDiv = document.createElement('div');
      noticeDiv.id = 'custom-customer-notice';
      noticeDiv.className = 'space-y-3';
      noticeDiv.innerHTML = `${getEditingBannerHTML()}${getCustomerNoticeBoxHTML(false)}`;
      form.insertBefore(noticeDiv, form.firstChild);
    }

    const lineInput = container.querySelector('input[onchange*="customerLine"]');
    if (lineInput) {
      lineInput.placeholder = '務必留清楚並加入官方 LINE（一對一溝通調整）';
      if (lineInput.parentElement && !document.getElementById('line-id-helper-text')) {
        const hint = document.createElement('p');
        hint.id = 'line-id-helper-text';
        hint.className = 'text-[11px] font-bold text-bando-red mt-1';
        hint.textContent = '※ 請務必加入上方綠色官方 LINE，並將 LINE ID 留清楚以便一對一溝通調整';
        lineInput.parentElement.appendChild(hint);
      }
    }
  }

  if ((appState.activeTab === 'menu_select' || appState.activeTab === 'mode_options') && !document.getElementById('custom-menu-notice')) {
    const wrapper = container.firstElementChild;
    if (wrapper) {
      const menuNotice = document.createElement('div');
      menuNotice.id = 'custom-menu-notice';
      menuNotice.className = 'space-y-3';
      menuNotice.innerHTML = `${getEditingBannerHTML()}${getCustomerNoticeBoxHTML(true)}`;
      wrapper.insertBefore(menuNotice, wrapper.children[1] || null);
    }
  }
}

window.editCustomerOrder = function (orderId) {
  const backendTarget = window.getBackendOrders().find(o => o.orderId === orderId);
  const custTarget = window.getCustomerOrders().find(o => o.orderId === orderId);
  const target = backendTarget || custTarget;
  if (!target) {
    showToast('找不到這筆訂單資料', '⚠️');
    return;
  }

  pauseAutoSpinTimer();
  disposeDishThreeViewer();

  const raw = target.rawPayload || {};
  appState.editingOrderId = target.orderId;
  appState.hasUserChosenMode = true;

  if (getOrderServiceType(target) === 'frozen') {
    appState.serviceMode = 'frozen';
    const qtyMap = {
      frz_1: 0, frz_2: 0, frz_3: 0,
      frz_4: 0, frz_5: 0, frz_6: 0,
      frz_7: 0, frz_8: 0, frz_9: 0
    };
    if (raw.itemQuantities) {
      Object.assign(qtyMap, raw.itemQuantities);
    } else if (Array.isArray(target.items)) {
      target.items.forEach(item => {
        const matched = FROZEN_PRODUCTS.find(p => p.name === item.name);
        if (matched) qtyMap[matched.id] = Math.max(0, parseInt(item.qty, 10) || 0);
      });
    }

    const nameMatch = String(target.customerTitle || '').match(/^(.*?)\s*（/);
    const phoneMatch = String(target.customerTitle || '').match(/（(.*?)）/);
    const dateMatch = String(target.scheduleInfo || '').match(/到貨\s*([0-9-]+)/);
    const boxMatch = String(target.scheduleInfo || '').match(/（(\d+)\s*箱）/);

    appState.frozen = {
      ...appState.frozen,
      recipientName: raw.recipientName ?? (nameMatch ? nameMatch[1].trim() : ''),
      recipientPhone: raw.recipientPhone ?? (phoneMatch ? phoneMatch[1].trim() : ''),
      deliveryDate: raw.deliveryDate ?? (dateMatch ? dateMatch[1] : appState.frozen.deliveryDate),
      deliverySlot: raw.deliverySlot ?? appState.frozen.deliverySlot,
      deliveryAddress: raw.deliveryAddress ?? (target.locationInfo === '未填地址' ? '' : (target.locationInfo || '')),
      storageNote: raw.storageNote ?? appState.frozen.storageNote,
      lineId: raw.lineId ?? target.lineId ?? '',
      boxCount: raw.boxCount ?? (boxMatch ? Math.max(1, parseInt(boxMatch[1], 10) || 1) : 1),
      itemQuantities: qtyMap
    };
    appState.frozenPreviewId = FROZEN_PRODUCTS[0].id;
  } else {
    appState.serviceMode = 'banquet';
    const restoredDishes = raw.selectedDishes ? { ...raw.selectedDishes } : {};
    if (!raw.selectedDishes && Array.isArray(target.selectedDishNames)) {
      target.selectedDishNames.forEach(label => {
        const parts = String(label).split('：');
        const dishName = parts.length > 1 ? parts.slice(1).join('：').trim() : '';
        if (!dishName) return;
        for (const cat of MENU_CATEGORIES) {
          const found = cat.dishes.find(d => d.name === dishName);
          if (found) {
            restoredDishes[cat.id] = found.id;
            break;
          }
        }
      });
    }

    const nameMatch = String(target.customerTitle || '').match(/^(.*?)\s*（/);
    const phoneMatch = String(target.customerTitle || '').match(/（(.*?)）/);
    const dateMatch = String(target.scheduleInfo || '').match(/^([0-9-]+)/);
    const tableMatch = String(target.scheduleInfo || '').match(/（(\d+)\s*桌）/);

    appState.banquet = {
      ...appState.banquet,
      customerName: raw.customerName ?? (nameMatch ? nameMatch[1].trim() : ''),
      customerPhone: raw.customerPhone ?? (phoneMatch ? phoneMatch[1].trim() : ''),
      customerLine: raw.customerLine ?? target.lineId ?? '',
      eventDate: raw.eventDate ?? (dateMatch ? dateMatch[1] : appState.banquet.eventDate),
      banquetTime: raw.banquetTime ?? appState.banquet.banquetTime,
      banquetType: raw.banquetType ?? appState.banquet.banquetType,
      tableCount: raw.tableCount ?? (tableMatch ? Math.max(1, parseInt(tableMatch[1], 10) || 1) : 10),
      budgetMode: raw.budgetMode ?? appState.banquet.budgetMode,
      budgetAmount: raw.budgetAmount ?? appState.banquet.budgetAmount,
      venueType: raw.venueType ?? appState.banquet.venueType,
      venueAddress: raw.venueAddress ?? (target.locationInfo === '未填場地' ? '' : (target.locationInfo || '')),
      noBeef: raw.noBeef ?? appState.banquet.noBeef,
      noLamb: raw.noLamb ?? appState.banquet.noLamb,
      seafoodAllergyNote: raw.seafoodAllergyNote ?? '',
      needVegetarianTable: raw.needVegetarianTable ?? false,
      vegetarianTableCount: raw.vegetarianTableCount ?? 1,
      selectedDishes: restoredDishes
    };
    appState.hasVisitedMenuSelectOnce = true;
    resetMenuToFirstCourse();
  }

  appState.activeTab = 'customer_info';
  saveStateToStorage();
  renderModeSwitchUI();
  renderNavigationAndBadges();
  renderCurrentTabView();
  window.scrollTo(0, 0);
  showToast(`正在編輯訂單 ${target.orderId}，修改後送出將覆蓋原單`, '✏️');
};

window.cancelEditingOrder = function () {
  appState.editingOrderId = null;
  saveStateToStorage();
  renderCurrentTabView();
  showToast('已取消編輯模式', '↩️');
};

window.buildCustomerOrdersHTML = function () {
  const custOrders = window.getCustomerOrders();
  const backendOrders = window.getBackendOrders();

  const allMergedOrders = custOrders.map(co => {
    const matched = backendOrders.find(bo => bo.orderId === co.orderId);
    return matched ? { ...co, ...matched } : co;
  });

  const effectiveFilter = getEffectiveCustomerOrderFilter();

  const orders = effectiveFilter === 'all'
    ? allMergedOrders
    : allMergedOrders.filter(o => getOrderServiceType(o) === effectiveFilter);

  const filterLabel = effectiveFilter === 'frozen'
    ? '冷凍宅配'
    : effectiveFilter === 'banquet'
      ? '一桌菜色'
      : '全部模式';

  const filterBarHTML = ``;

  if (!orders.length) {
    return `
      <div class="max-w-3xl mx-auto surface-blend rounded-3xl p-8 text-center space-y-4 tab-fade-in">
        <div class="text-4xl">🧾</div>
        <h2 class="font-serif text-xl sm:text-2xl font-black text-bando-ink">尚無「${filterLabel}」訂購紀錄</h2>
        <p class="text-sm text-bando-muted">
          ${allMergedOrders.length > 0
            ? '這台裝置有其他模式的訂購紀錄，可切換上方篩選查看，或前往目前模式填寫新預約。'
            : '完成預約並點選「送出預約給團隊」後，您的訂購紀錄會保存在這台裝置中，隨時都能再次下拉查看或編輯。'}
        </p>
        ${allMergedOrders.length > 0 ? `<div class="flex justify-center">${filterBarHTML}</div>` : ''}
        <div class="pt-2">
          <button type="button" onclick="switchTab('customer_info')"
            class="px-5 py-2.5 rounded-xl bg-bando-red text-white text-sm font-bold cursor-pointer">
            前往填寫預約資料 →
          </button>
        </div>
      </div>
    `;
  }

  return `
    <div class="max-w-4xl mx-auto space-y-5 tab-fade-in">
      <div class="pb-4 border-b border-bando-gold/30 flex flex-wrap items-end justify-between gap-3">
        <div class="space-y-1">
          <p class="text-xs font-bold tracking-wider text-bando-red uppercase">顧客專屬查詢</p>
          <h2 class="font-serif text-2xl sm:text-3xl font-black text-bando-ink">我的訂購紀錄（${filterLabel}）</h2>
          <p class="text-xs text-bando-muted">預設依目前所在模式分開顯示；點擊各筆訂單可下拉展開／收合詳細菜色、金額與團隊回覆。</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-xs text-bando-muted">顯示 ${orders.length} 筆</span>
          <button type="button" onclick="clearCustomerOrders()"
            class="px-3 py-1.5 rounded-xl bg-amber-100 text-bando-darkRed text-xs font-bold cursor-pointer">
            清空紀錄
          </button>
        </div>
      </div>

      ${filterBarHTML}

      <div class="space-y-3">
        ${orders.map(o => {
          const decision = o.sellerDecision || (o.sellerAccepted ? 'accepted' : 'pending');
          const isExpanded = !!expandedCustomerOrderIds[o.orderId];
          const isFrozen = getOrderServiceType(o) === 'frozen';
          const statusBadge = decision === 'accepted'
            ? '<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">✓ 團隊已確認接單</span>'
            : decision === 'rejected'
              ? '<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-100 text-red-800">✕ 團隊未接單</span>'
              : '<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900">⏳ 待團隊確認是否接單</span>';

          return `
            <div class="surface-blend rounded-2xl p-4 sm:p-5 border border-bando-gold/30 space-y-2.5">
              <div onclick="toggleCustomerOrderAccordion('${escapeHtml(o.orderId || '')}')"
                class="flex flex-wrap items-center justify-between gap-2 cursor-pointer select-none">
                <div class="font-bold text-sm sm:text-base text-bando-ink flex flex-wrap items-center gap-1.5">
                  <span class="text-xs px-2 py-0.5 rounded-full ${isFrozen ? 'bg-sky-100 text-bando-frost' : 'bg-bando-red/10 text-bando-red'}">
                    ${isFrozen ? '冷凍宅配' : '一桌菜色'}
                  </span>
                  <span>${escapeHtml(o.orderId || '')}・${escapeHtml(o.customerTitle || '')}</span>
                  ${o.isEdited ? '<span class="text-[11px] px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 font-bold">已編輯更新</span>' : ''}
                </div>
                <div class="flex items-center gap-2">
                  ${statusBadge}
                  <span class="font-serif font-black text-base text-bando-red">
                    $${Number(o.grandTotal || 0).toLocaleString()}
                  </span>
                  <span class="text-xs font-bold text-bando-muted px-2 py-0.5 rounded-lg bg-white/80 border border-bando-gold/30">
                    ${isExpanded ? '收合 ▲' : '下拉展開 ▼'}
                  </span>
                </div>
              </div>

              <div class="text-xs text-bando-muted flex flex-wrap items-center justify-between gap-2">
                <span>${escapeHtml(o.scheduleInfo || '')}${o.locationInfo ? `｜${escapeHtml(o.locationInfo)}` : ''}</span>
                <span class="text-[11px]">${o.updatedAt ? `最後修改：${escapeHtml(o.updatedAt)}` : `送出時間：${escapeHtml(o.createdAt || '')}`}</span>
              </div>

              ${isExpanded ? `
                <div class="space-y-2.5 pt-1 border-t border-bando-gold/20">
                  ${decision === 'rejected' ? `
                    <div class="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-900">
                      <strong>未接單原因備註：</strong>${escapeHtml(o.rejectReason || '團隊暫無法承接此檔期，歡迎透過官方 LINE 聯繫調整')}
                    </div>
                  ` : ''}

                  <div class="text-xs sm:text-sm text-bando-ink bg-white/80 rounded-xl p-3 border border-bando-gold/20 whitespace-pre-line leading-relaxed">
                    ${escapeHtml(o.fullSummaryText || o.summaryText || '')}
                  </div>

                  <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] text-bando-muted pt-1">
                    <span>${o.updatedAt ? `原送出：${escapeHtml(o.createdAt || '')}` : ''}</span>
                    <div class="flex items-center gap-2">
                      <button type="button" onclick="editCustomerOrder('${escapeHtml(o.orderId || '')}')"
                        class="px-3 py-1.5 rounded-lg bg-bando-red hover:bg-bando-darkRed text-white font-bold text-xs cursor-pointer">
                        ✏️ 編輯訂單
                      </button>
                      <button type="button" onclick="copySpecificCustomerOrder('${escapeHtml(o.orderId || '')}')"
                        class="px-3 py-1.5 rounded-lg bg-bando-jade hover:bg-emerald-800 text-white font-bold text-xs cursor-pointer">
                        📋 複製明細
                      </button>
                    </div>
                  </div>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
};

function switchTab(tabId) {
  pauseAutoSpinTimer();
  disposeDishThreeViewer();
  if (typeof stopFlipGameTimers === 'function') stopFlipGameTimers();
  if (appState.activeTab === 'mini_game' && tabId !== 'mini_game') {
    stopGameTimer();
    if (gameState.status === 'playing') gameState.status = 'idle';
  }

  if (tabId === 'menu_select' && appState.serviceMode === 'banquet' && !appState.hasVisitedMenuSelectOnce) {
    appState.hasVisitedMenuSelectOnce = true;
    resetMenuToFirstCourse();
  }

  appState.activeTab = tabId;
  saveStateToStorage();
  renderNavigationAndBadges();
  renderCurrentTabView();
  window.scrollTo(0, 0);
}

function renderCurrentTabView() {
  const container = document.getElementById('app-view-container');
  if (!container) return;
  const tab = appState.activeTab;

  if (tab === 'my_orders') {
    disposeDishThreeViewer();
    container.innerHTML = window.buildCustomerOrdersHTML();
    syncTeamIntroNavVisibility();
    return;
  }

  if (tab === 'team_intro') {
    disposeDishThreeViewer();
    container.innerHTML = buildTeamIntroHTML();
    injectPageNotices();
    syncTeamIntroNavVisibility();
    return;
  }

  if (tab === 'mini_game') {
    disposeDishThreeViewer();
    container.innerHTML = typeof buildMiniGameHTML === 'function'
      ? buildMiniGameHTML()
      : '<div class="text-center py-10 text-sm text-bando-muted">小遊戲載入中...</div>';
    injectPageNotices();
    syncTeamIntroNavVisibility();
    return;
  }

  if (tab === 'admin_login') {
    disposeDishThreeViewer();
    container.innerHTML = appState.isAdminLoggedIn ? window.buildAdminDashboardHTML() : buildAdminLoginTabHTML();
    if (appState.isAdminLoggedIn && typeof syncAdminStatsButtonsUI === 'function') {
      syncAdminStatsButtonsUI();
    }
    injectPageNotices();
    syncTeamIntroNavVisibility();
    return;
  }

  if (appState.serviceMode === 'banquet') {
    if (tab === 'menu_select') {
      if (!appState.hasVisitedMenuSelectOnce) {
        appState.hasVisitedMenuSelectOnce = true;
        resetMenuToFirstCourse();
        saveStateToStorage();
      }
      captureCourseTabsScroll();
      disposeDishThreeViewer();
      const previewObj = getActivePreviewItem();
      applyShapeProfileToState(previewObj?.shapeProfile);
      container.innerHTML = buildBanquetMenuLeftRightHTML();
      restoreCourseTabsScroll('course-tab-' + appState.activeCourseId);
      bindDish3DStageGesture();
      if (appState.dish3DAutoSpin) startAutoSpin();
      injectPageNotices();
      syncTeamIntroNavVisibility();
      return;
    }
    disposeDishThreeViewer();
    container.innerHTML = buildBanquetCustomerInfoHTML();
  } else {
    if (tab === 'mode_options') {
      disposeDishThreeViewer();
      const previewObj = getActivePreviewItem();
      applyShapeProfileToState(previewObj?.shapeProfile);
      container.innerHTML = buildFrozenProductsHTML();
      bindDish3DStageGesture();
      if (appState.dish3DAutoSpin) startAutoSpin();
      injectPageNotices();
      syncTeamIntroNavVisibility();
      return;
    }
    disposeDishThreeViewer();
    container.innerHTML = buildFrozenCustomerInfoHTML();
  }

  injectPageNotices();
  syncTeamIntroNavVisibility();
}

function updateBanquetField(field, value) {
  appState.banquet[field] = value;
  saveStateToStorage();
  renderNavigationAndBadges();
  if (appState.activeTab === 'customer_info' || appState.activeTab === 'menu_select') {
    renderCurrentTabView();
  }
}

function handleBanquetFormSubmit(event) {
  event.preventDefault();
  appState.hasUserChosenMode = true;
  appState.hasVisitedMenuSelectOnce = true;
  resetMenuToFirstCourse();
  saveStateToStorage();
  switchTab('menu_select');
  showToast('已儲存宴席資料與預算，前往第 1 道菜色', '🍖');
}

function buildBanquetCustomerInfoHTML() {
  const b = appState.banquet;
  const totals = calculateBanquetTotals();

  return `
    <div class="max-w-3xl mx-auto space-y-8 tab-fade-in">
      <form onsubmit="handleBanquetFormSubmit(event)" class="space-y-7">
        <div class="space-y-4">
          <h3 class="font-serif font-bold text-base text-bando-darkRed">主家聯絡資訊</h3>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div class="min-w-0">
              <label class="block text-xs font-bold text-bando-muted mb-1.5">主家尊姓大名 *</label>
              <input
                type="text"
                required
                value="${escapeHtml(b.customerName)}"
                onchange="updateBanquetField('customerName', this.value)"
                onkeydown="if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); updateBanquetField('customerName', this.value); }"
                placeholder="例：陳府喜宴 / 陳先生"
                class="w-full min-w-0 rounded-xl bg-white/80 border border-bando-gold/35 px-3.5 py-2.5 text-sm font-bold text-bando-ink focus:border-bando-red focus:bg-white focus:outline-none"
              />
            </div>
            <div class="min-w-0">
              <label class="block text-xs font-bold text-bando-muted mb-1.5">聯絡手機 *</label>
              <input
                type="tel"
                required
                value="${escapeHtml(b.customerPhone)}"
                onchange="updateBanquetField('customerPhone', this.value)"
                onkeydown="if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); updateBanquetField('customerPhone', this.value); }"
                placeholder="0912-345-678"
                class="w-full min-w-0 rounded-xl bg-white/80 border border-bando-gold/35 px-3.5 py-2.5 text-sm font-bold text-bando-ink focus:border-bando-red focus:bg-white focus:outline-none"
              />
            </div>
            <div class="min-w-0">
              <label class="block text-xs font-bold text-bando-muted mb-1.5">LINE ID（選填）</label>
              <input
                type="text"
                value="${escapeHtml(b.customerLine)}"
                onchange="updateBanquetField('customerLine', this.value)"
                onkeydown="if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); updateBanquetField('customerLine', this.value); }"
                placeholder="方便傳送確認單"
                class="w-full min-w-0 rounded-xl bg-white/80 border border-bando-gold/35 px-3.5 py-2.5 text-sm font-bold text-bando-ink focus:border-bando-red focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div class="space-y-4">
          <h3 class="font-serif font-bold text-base text-bando-darkRed">宴席規模、場地與金額預算</h3>
          <div class="grid grid-cols-1 sm:grid-cols-4 gap-4 items-start">
            <div class="min-w-0">
              <label class="block text-xs font-bold text-bando-muted mb-1.5">宴客日期 *</label>
              <input
                type="text"
                inputmode="numeric"
                required
                value="${escapeHtml(b.eventDate || '')}"
                placeholder="YYYY-MM-DD（例：2026-12-25）"
                onchange="updateBanquetField('eventDate', this.value.trim())"
                onkeydown="if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); updateBanquetField('eventDate', this.value.trim()); }"
                class="w-full min-w-0 rounded-xl bg-white/80 border border-bando-gold/35 px-3.5 py-2.5 text-sm font-bold text-bando-ink focus:border-bando-red focus:bg-white focus:outline-none"
              />
            </div>

            <div class="min-w-0">
              <label class="block text-xs font-bold text-bando-muted mb-1.5">開席時段 *</label>
              <select
                onchange="updateBanquetField('banquetTime', this.value)"
                class="w-full min-w-0 rounded-xl bg-white/80 border border-bando-gold/35 px-3.5 py-2.5 text-sm font-bold text-bando-ink focus:border-bando-red focus:bg-white focus:outline-none"
              >
                <option value="午宴 12:00 開席" ${b.banquetTime === '午宴 12:00 開席' ? 'selected' : ''}>午宴 12:00 開席</option>
                <option value="晚宴 18:00 開席" ${b.banquetTime === '晚宴 18:00 開席' ? 'selected' : ''}>晚宴 18:00 開席</option>
                <option value="其他時段（備註說明）" ${b.banquetTime === '其他時段（備註說明）' ? 'selected' : ''}>其他時段（備註說明）</option>
              </select>
            </div>

            <div class="min-w-0">
              <label class="block text-xs font-bold text-bando-muted mb-1.5">正式桌數 *</label>
              <input
                type="number"
                min="1"
                max="200"
                required
                value="${escapeHtml(String(b.tableCount))}"
                onchange="updateBanquetField('tableCount', Math.max(1, parseInt(this.value, 10) || 1))"
                onkeydown="if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); updateBanquetField('tableCount', Math.max(1, parseInt(this.value, 10) || 1)); }"
                class="w-full min-w-0 rounded-xl bg-white/80 border border-bando-gold/35 px-3.5 py-2.5 text-sm font-bold text-bando-ink focus:border-bando-red focus:bg-white focus:outline-none"
              />
            </div>

            <div class="min-w-0">
              <label class="block text-xs font-bold text-bando-muted mb-1.5">活動類型 *</label>
              <select
                onchange="updateBanquetField('banquetType', this.value)"
                class="w-full min-w-0 rounded-xl bg-white/80 border border-bando-gold/35 px-3.5 py-2.5 text-sm font-bold text-bando-ink focus:border-bando-red focus:bg-white focus:outline-none"
              >
                <option value="慶生/大壽" ${b.banquetType === '慶生/大壽' ? 'selected' : ''}>慶生/大壽</option>
                <option value="社區活動" ${b.banquetType === '社區活動' ? 'selected' : ''}>社區活動</option>
                <option value="廟宇活動" ${b.banquetType === '廟宇活動' ? 'selected' : ''}>廟宇活動</option>
                <option value="喜慶" ${b.banquetType === '喜慶' ? 'selected' : ''}>喜慶</option>
                <option value="結婚喜宴" ${b.banquetType === '結婚喜宴' ? 'selected' : ''}>結婚喜宴</option>
                <option value="喪事" ${b.banquetType === '喪事' ? 'selected' : ''}>喪事</option>
                <option value="滿月/周歲" ${b.banquetType === '滿月/周歲' ? 'selected' : ''}>滿月/周歲</option>
                <option value="其他活動" ${b.banquetType === '其他活動' ? 'selected' : ''}>其他活動</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="min-w-0">
              <label class="block text-xs font-bold text-bando-muted mb-1.5">場地類型</label>
              <select
                onchange="updateBanquetField('venueType', this.value)"
                class="w-full min-w-0 rounded-xl bg-white/80 border border-bando-gold/35 px-3.5 py-2.5 text-sm font-bold text-bando-ink focus:border-bando-red focus:bg-white focus:outline-none"
              >
                <option value="自家門口/巷弄搭棚" ${b.venueType === '自家門口/巷弄搭棚' ? 'selected' : ''}>自家門口/巷弄搭棚</option>
                <option value="社區/廟宇廣場" ${b.venueType === '社區/廟宇廣場' ? 'selected' : ''}>社區/廟宇廣場</option>
                <option value="室內活動中心/會館" ${b.venueType === '室內活動中心/會館' ? 'selected' : ''}>室內活動中心/會館</option>
                <option value="其他場地" ${b.venueType === '其他場地' ? 'selected' : ''}>其他場地</option>
              </select>
            </div>

            <div class="min-w-0">
              <label class="block text-xs font-bold text-bando-muted mb-1.5">詳細場地地址</label>
              <input
                type="text"
                value="${escapeHtml(b.venueAddress)}"
                onchange="updateBanquetField('venueAddress', this.value)"
                onkeydown="if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); updateBanquetField('venueAddress', this.value); }"
                placeholder="例：高雄市三民區○○路○○號（請註明水源與電力）"
                class="w-full min-w-0 rounded-xl bg-white/80 border border-bando-gold/35 px-3.5 py-2.5 text-sm font-bold text-bando-ink focus:border-bando-red focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div class="rounded-2xl bg-bando-paper border border-bando-gold/40 p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <label class="text-xs font-bold text-bando-darkRed">金額預算設定（填 0 代表不限預算）</label>
              <div class="inline-flex rounded-xl bg-white p-1 border border-bando-gold/30 text-xs font-bold">
                <button type="button" onclick="updateBanquetField('budgetMode', 'perTable')"
                  class="px-3 py-1 rounded-lg cursor-pointer ${b.budgetMode !== 'total' ? 'bg-bando-red text-white' : 'text-bando-muted'}">
                  每桌預算
                </button>
                <button type="button" onclick="updateBanquetField('budgetMode', 'total')"
                  class="px-3 py-1 rounded-lg cursor-pointer ${b.budgetMode === 'total' ? 'bg-bando-red text-white' : 'text-bando-muted'}">
                  整場總預算
                </button>
              </div>
            </div>

            <input
              type="number"
              min="0"
              step="500"
              value="${escapeHtml(String(b.budgetAmount ?? 0))}"
              onchange="updateBanquetField('budgetAmount', Math.max(0, parseInt(this.value, 10) || 0))"
              onkeydown="if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); updateBanquetField('budgetAmount', Math.max(0, parseInt(this.value, 10) || 0)); }"
              placeholder="${b.budgetMode === 'total' ? '輸入整場總預算（元）' : '輸入每桌預算（元）'}"
              class="w-full rounded-xl bg-white border border-bando-gold/40 px-3.5 py-2.5 text-sm font-bold text-bando-ink focus:border-bando-red focus:outline-none"
            />

            <div class="text-xs text-bando-muted flex flex-wrap items-center justify-between gap-2 pt-1">
              <span>換算每桌預算：<strong class="text-bando-ink">$${totals.perTableBudget.toLocaleString()}</strong> / 桌</span>
              <span>整場總預算：<strong class="text-bando-ink">$${totals.totalBudget.toLocaleString()}</strong></span>
              <span>建議菜色道數：<strong class="text-bando-red">${totals.recommendedCourses} 道</strong></span>
            </div>
          </div>
        </div>

        <div class="space-y-4">
          <h3 class="font-serif font-bold text-base text-bando-darkRed">飲食禁忌與特殊需求</h3>
          <div class="flex flex-wrap gap-5 text-sm font-bold text-bando-ink">
            <label class="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" ${b.noBeef ? 'checked' : ''} onchange="updateBanquetField('noBeef', this.checked)" class="w-4 h-4 accent-bando-red" />
              <span>不吃牛</span>
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" ${b.noLamb ? 'checked' : ''} onchange="updateBanquetField('noLamb', this.checked)" class="w-4 h-4 accent-bando-red" />
              <span>不吃羊</span>
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" ${b.needVegetarianTable ? 'checked' : ''} onchange="updateBanquetField('needVegetarianTable', this.checked)" class="w-4 h-4 accent-bando-red" />
              <span>需準備全素桌</span>
            </label>
          </div>
          ${b.needVegetarianTable ? `
            <div class="max-w-xs">
              <label class="block text-xs font-bold text-bando-muted mb-1.5">全素桌數</label>
              <input
                type="number"
                min="1"
                max="${totals.tableCount}"
                value="${escapeHtml(String(b.vegetarianTableCount || 1))}"
                onchange="updateBanquetField('vegetarianTableCount', Math.max(1, parseInt(this.value, 10) || 1))"
                onkeydown="if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); updateBanquetField('vegetarianTableCount', Math.max(1, parseInt(this.value, 10) || 1)); }"
                class="w-full rounded-xl bg-white/80 border border-bando-gold/35 px-3.5 py-2 text-sm font-bold text-bando-ink"
              />
            </div>
          ` : ''}
        </div>

        <div>
          <label class="block text-xs font-bold text-bando-muted mb-1.5">過敏原或特殊備註</label>
          <input
            type="text"
            value="${escapeHtml(b.seafoodAllergyNote)}"
            onchange="updateBanquetField('seafoodAllergyNote', this.value)"
            onkeydown="if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); updateBanquetField('seafoodAllergyNote', this.value); }"
            placeholder="例：部分賓客對甲殼類過敏、需提早 30 分鐘出冷盤"
            class="w-full rounded-xl bg-white/80 border border-bando-gold/35 px-3.5 py-2.5 text-sm font-bold text-bando-ink focus:border-bando-red focus:bg-white focus:outline-none"
          />
        </div>

        <div class="pt-2 flex flex-wrap items-center justify-end gap-3">
          <button type="submit"
            class="px-7 py-3.5 rounded-xl bg-bando-red hover:bg-bando-darkRed text-white font-serif font-bold text-base shadow cursor-pointer">
            儲存並前往選擇菜色 →
          </button>
        </div>
      </form>
    </div>
  `;
}

function buildBudgetStatusBannerHTML() {
  const t = calculateBanquetTotals();
  if (!t.hasBudget) {
    return `
      <div class="rounded-2xl bg-bando-paper border border-bando-gold/35 px-4 py-3 text-xs sm:text-sm flex flex-wrap items-center justify-between gap-2">
        <span>預算設定：<strong>不限預算</strong>（${t.tableCount} 桌・場地：${escapeHtml(appState.banquet.venueType)}）</span>
        <span>已選 <strong>${t.selectedCount} / ${t.totalCourses}</strong> 道・單桌 <strong>$${t.perTablePrice.toLocaleString()}</strong>・整場 <strong>$${t.dishesTotal.toLocaleString()}</strong></span>
      </div>
    `;
  }

  const courseOver = t.selectedCount > t.recommendedCourses;
  const bannerStyle = t.isOverBudget
    ? 'bg-red-50 border-red-300 text-red-900'
    : 'bg-emerald-50 border-emerald-300 text-emerald-950';

  return `
    <div class="rounded-2xl border px-4 py-3.5 space-y-2 ${bannerStyle}">
      <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-bold">
        <span>
          ${t.isOverBudget
            ? `⚠️ 已超過預算：每桌超支 $${t.perTableDiff.toLocaleString()}、整場超支 $${t.totalDiff.toLocaleString()}`
            : `✅ 預算控制良好：整場尚餘 $${Math.abs(t.totalDiff).toLocaleString()}（每桌尚餘 $${Math.abs(t.perTableDiff).toLocaleString()}）`}
        </span>
        <span>已選總額 $${t.dishesTotal.toLocaleString()} / 預算 $${t.totalBudget.toLocaleString()}</span>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span>
          依每桌預算 <strong>$${t.perTableBudget.toLocaleString()}</strong> 建議選擇 <strong>${t.recommendedCourses} 道</strong>（目前已選 <strong>${t.selectedCount} 道</strong>，可自由跳過不選）
          ${courseOver ? '・<strong class="text-red-700">已超過建議道數</strong>' : ''}
        </span>
        <span>單桌菜色小計：<strong>$${t.perTablePrice.toLocaleString()}</strong>（${t.tableCount} 桌）</span>
      </div>
    </div>
  `;
}

function selectDish(categoryId, dishId) {
  const current = appState.banquet.selectedDishes[categoryId];
  if (current === dishId) {
    appState.banquet.selectedDishes[categoryId] = null;
    showToast('已取消此道菜色（設為不選）', '↩️');
  } else {
    appState.banquet.selectedDishes[categoryId] = dishId;
    appState.previewDishId = dishId;
    showToast('已更新該道菜色', '🍖');
  }
  saveStateToStorage();
  renderNavigationAndBadges();
  renderCurrentTabView();
}

function skipDishAndNext(categoryId) {
  const targetCatId = categoryId || appState.activeCourseId;
  appState.banquet.selectedDishes[targetCatId] = null;

  const currentIdx = MENU_CATEGORIES.findIndex(c => c.id === targetCatId);
  if (currentIdx !== -1 && currentIdx < MENU_CATEGORIES.length - 1) {
    const nextCat = MENU_CATEGORIES[currentIdx + 1];
    appState.activeCourseId = nextCat.id;
    const nextDishId = appState.banquet.selectedDishes[nextCat.id] || (nextCat.dishes[0] && nextCat.dishes[0].id);
    if (nextDishId) appState.previewDishId = nextDishId;
    showToast(`此道不選，前往 ${nextCat.step}・${nextCat.title}`, '➡️');
  } else {
    showToast('此道不選，已完成最後一道瀏覽', '✅');
  }

  saveStateToStorage();
  renderNavigationAndBadges();
  renderCurrentTabView();
}

function updateCourseTabsAndNavUI(activeCategoryId) {
  const b = appState.banquet;
  const activeIndex = Math.max(0, MENU_CATEGORIES.findIndex(c => c.id === activeCategoryId));
  const prevCat = activeIndex > 0 ? MENU_CATEGORIES[activeIndex - 1] : null;
  const nextCat = activeIndex < MENU_CATEGORIES.length - 1 ? MENU_CATEGORIES[activeIndex + 1] : null;

  MENU_CATEGORIES.forEach(cat => {
    const btn = document.getElementById('course-tab-' + cat.id);
    if (!btn) return;
    const isCurrentCat = cat.id === activeCategoryId;
    const hasChosen = !!b.selectedDishes[cat.id];
    btn.className = `shrink-0 px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border cursor-pointer ${
      isCurrentCat
        ? 'bg-bando-red text-white border-bando-red'
        : 'bg-white/80 text-bando-ink border-bando-gold/30 hover:border-bando-red'
    }`;
    btn.innerHTML = `
      <span>${cat.icon}</span>
      <span>${cat.step}</span>
      <span>${escapeHtml(cat.title)}</span>
      ${hasChosen ? `<span class="w-2 h-2 rounded-full ${isCurrentCat ? 'bg-bando-lightGold' : 'bg-bando-jade'}"></span>` : ''}
    `;
  });

  const prevBtn = document.getElementById('course-prev-step-btn');
  const nextBtn = document.getElementById('course-next-step-btn');
  const counterEl = document.getElementById('course-step-counter');

  if (prevBtn) {
    prevBtn.disabled = !prevCat;
    prevBtn.innerHTML = `<span>←</span><span>${prevCat ? `上一道：${prevCat.step} ${escapeHtml(prevCat.title)}` : '已是第 1 道'}</span>`;
    prevBtn.className = `px-4 py-2 rounded-xl border border-bando-gold/45 bg-white text-xs font-bold text-bando-ink flex items-center gap-1.5 transition ${
      !prevCat ? 'opacity-35 cursor-not-allowed' : 'hover:bg-amber-50 hover:border-bando-red cursor-pointer'
    }`;
  }

  if (nextBtn) {
    nextBtn.disabled = !nextCat;
    nextBtn.innerHTML = `<span>${nextCat ? `下一道：${nextCat.step} ${escapeHtml(nextCat.title)}` : '已是最後一道'}</span><span>→</span>`;
    nextBtn.className = `px-4 py-2 rounded-xl border border-bando-gold/45 bg-white text-xs font-bold text-bando-ink flex items-center gap-1.5 transition ${
      !nextCat ? 'opacity-35 cursor-not-allowed' : 'hover:bg-amber-50 hover:text-white hover:border-bando-red cursor-pointer'
    }`;
  }

  if (counterEl) {
    counterEl.textContent = `${activeIndex + 1} / ${MENU_CATEGORIES.length}`;
  }
}

function updateCoursePanelBody(activeCategoryId, previewDishObj) {
  const panelEl = document.getElementById('course-selection-panel');
  if (!panelEl) return;

  const activeCat = MENU_CATEGORIES.find(c => c.id === activeCategoryId) || MENU_CATEGORIES[0];
  const activeIndex = Math.max(0, MENU_CATEGORIES.findIndex(c => c.id === activeCat.id));
  const prevCat = activeIndex > 0 ? MENU_CATEGORIES[activeIndex - 1] : null;
  const nextCat = activeIndex < MENU_CATEGORIES.length - 1 ? MENU_CATEGORIES[activeIndex + 1] : null;
  const selectedDishId = appState.banquet.selectedDishes[activeCat.id];

  panelEl.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <span class="text-xs font-bold text-bando-red">${activeCat.step}・${escapeHtml(activeCat.auspicious)}</span>
        <h3 class="font-serif text-xl font-black text-bando-ink">${activeCat.icon} ${escapeHtml(activeCat.title)}</h3>
      </div>
      <div class="flex items-center gap-2">
        <span class="text-xs text-bando-muted">${selectedDishId ? '已選菜色（可再點取消）' : '目前為：不選'}</span>
        <button type="button" onclick="skipDishAndNext('${activeCat.id}')"
          class="px-3 py-1.5 rounded-xl border border-bando-gold/50 bg-white hover:bg-amber-50 text-xs font-bold text-bando-ink cursor-pointer">
          此道不選 → 下一道
        </button>
      </div>
    </div>

    <div class="space-y-3">
      ${activeCat.dishes.map(d => {
        const isSelected = selectedDishId === d.id;
        const isPreviewing = previewDishObj.id === d.id;
        return `
          <div onclick="previewDish('${d.id}')"
            class="rounded-2xl p-4 border cursor-pointer ${isSelected
              ? 'bg-amber-50/90 border-bando-red ring-1 ring-bando-red/40'
              : isPreviewing
                ? 'bg-white border-bando-gold'
                : 'bg-white/75 border-bando-gold/25 hover:bg-white'}">
            <div class="flex items-start justify-between gap-3">
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="font-serif font-bold text-base text-bando-ink">${d.artSymbol} ${escapeHtml(d.name)}</span>
                  <span class="text-[11px] px-2 py-0.5 rounded-full bg-bando-paper text-bando-muted font-bold">${escapeHtml(d.badge)}</span>
                  <span class="text-[11px] px-2 py-0.5 rounded-full bg-stone-100 text-stone-700 font-bold">${escapeHtml(d.dietary)}</span>
                </div>
                <p class="text-xs text-bando-muted leading-relaxed">${escapeHtml(d.desc)}</p>
              </div>
              <div class="text-right shrink-0 space-y-2">
                <div class="font-serif font-black text-base text-bando-red">$${d.price.toLocaleString()}</div>
                <button type="button" onclick="event.stopPropagation(); selectDish('${activeCat.id}', '${d.id}')"
                  class="px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${isSelected
                    ? 'bg-bando-jade text-white'
                    : 'bg-bando-red hover:bg-bando-darkRed text-white'}">
                  ${isSelected ? '✓ 已選此道' : '選用此道'}
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>

    <div class="hidden lg:flex items-center justify-between pt-3 border-t border-bando-gold/25">
      <button
        id="course-prev-step-btn"
        type="button"
        onclick="navigateCourseStep(-1)"
        ${!prevCat ? 'disabled' : ''}
        class="px-4 py-2 rounded-xl border border-bando-gold/45 bg-white text-xs font-bold text-bando-ink flex items-center gap-1.5 transition
        ${!prevCat ? 'opacity-35 cursor-not-allowed' : 'hover:bg-amber-50 hover:border-bando-red cursor-pointer'}"
      >
        <span>←</span>
        <span>${prevCat ? `上一道：${prevCat.step} ${escapeHtml(prevCat.title)}` : '已是第 1 道'}</span>
      </button>

      <span id="course-step-counter" class="text-xs font-bold text-bando-muted">${activeIndex + 1} / ${MENU_CATEGORIES.length}</span>

      <button
        id="course-next-step-btn"
        type="button"
        onclick="navigateCourseStep(1)"
        ${!nextCat ? 'disabled' : ''}
        class="px-4 py-2 rounded-xl border border-bando-gold/45 bg-white text-xs font-bold text-bando-ink flex items-center gap-1.5 transition
        ${!nextCat ? 'opacity-35 cursor-not-allowed' : 'hover:bg-amber-50 hover:text-white hover:border-bando-red cursor-pointer'}"
      >
        <span>${nextCat ? `下一道：${nextCat.step} ${escapeHtml(nextCat.title)}` : '已是最後一道'}</span>
        <span>→</span>
      </button>
    </div>
  `;
}

function updateDish3DPreview(previewDishObj) {
  const stage = document.getElementById('dish-3d-stage');
  if (!stage || !previewDishObj) return;

  if (previewDishObj.model3d) {
    initDishGLBViewer(stage, previewDishObj.model3d, previewDishObj.shapeProfile);
  } else {
    disposeDishThreeViewer();
    stage.innerHTML = `
      <div class="w-36 h-36 rounded-3xl bg-white/95 border-2 border-bando-gold shadow-xl flex flex-col items-center justify-center p-2.5 text-center">
        <div class="text-4xl mb-1">${previewDishObj.artSymbol}</div>
        <div class="font-serif font-bold text-xs text-bando-ink line-clamp-2">${escapeHtml(previewDishObj.shortName)}</div>
        <div class="text-xs font-black text-bando-red mt-0.5">$${previewDishObj.price.toLocaleString()}</div>
      </div>
    `;
  }
}

function jumpToCourseCategory(categoryId) {
  const targetCat = MENU_CATEGORIES.find(c => c.id === categoryId);
  if (!targetCat) return;

  appState.activeCourseId = categoryId;
  const chosenId = appState.banquet.selectedDishes[categoryId] || (targetCat.dishes[0] && targetCat.dishes[0].id);
  if (chosenId) appState.previewDishId = chosenId;

  const previewObj = getActivePreviewItem();
  applyShapeProfileToState(previewObj?.shapeProfile);
  saveStateToStorage();

  const panelEl = document.getElementById('course-selection-panel');
  if (appState.activeTab !== 'menu_select' || !panelEl) {
    renderCurrentTabView();
    return;
  }

  updateCourseTabsAndNavUI(categoryId);
  updateCoursePanelBody(categoryId, previewObj);

  if (previewObj?.model3d && dishThreeCtx?.model && window.THREE) {
    dishThreeCtx.model.rotation.x = window.THREE.MathUtils.degToRad(appState.dish3DRotX);
    dishThreeCtx.model.rotation.y = window.THREE.MathUtils.degToRad(appState.dish3DRotY);
  } else {
    updateDish3DPreview(previewObj);
  }

  restoreCourseTabsScroll('course-tab-' + categoryId);
}

function navigateCourseStep(delta) {
  const currentIdx = MENU_CATEGORIES.findIndex(c => c.id === appState.activeCourseId);
  if (currentIdx === -1) return;
  const nextIdx = currentIdx + delta;
  if (nextIdx < 0 || nextIdx >= MENU_CATEGORIES.length) return;
  jumpToCourseCategory(MENU_CATEGORIES[nextIdx].id);
}

function selectCourseCategory(categoryId) {
  jumpToCourseCategory(categoryId);
}

function previewDish(dishId) {
  captureCourseTabsScroll();
  appState.previewDishId = dishId;
  renderCurrentTabView();
}

function findDishById(dishId) {
  for (const cat of MENU_CATEGORIES) {
    const found = cat.dishes.find(d => d.id === dishId);
    if (found) return { category: cat, dish: found };
  }
  const firstCat = MENU_CATEGORIES[0];
  return { category: firstCat, dish: firstCat.dishes[0] };
}

function getActivePreviewItem() {
  if (appState.serviceMode === 'frozen') {
    const prod = FROZEN_PRODUCTS.find(p => p.id === appState.frozenPreviewId) || FROZEN_PRODUCTS[0];
    return {
      model3d: prod.model3d || '',
      photo: '',
      shapeProfile: prod.shapeProfile || 'box_compact',
      artSymbol: prod.artSymbol || '🧊',
      name: prod.name,
      shortName: prod.shortName || prod.name,
      desc: `${prod.spec ? `${prod.spec}｜` : ''}${prod.heating ? `加熱方式：${prod.heating}。` : ''}${prod.desc || ''}`,
      price: prod.price
    };
  }

  const activeCat = MENU_CATEGORIES.find(c => c.id === appState.activeCourseId) || MENU_CATEGORIES[0];
  const selectedDishId = appState.banquet.selectedDishes[activeCat.id];
  const { dish } = findDishById(appState.previewDishId || selectedDishId);
  return dish;
}

function adjustDish3DRotation(dx, dy) {
  appState.dish3DRotY = ((appState.dish3DRotY + dx + 540) % 360) - 180;
  appState.dish3DRotX = Math.max(-35, Math.min(35, appState.dish3DRotX + dy));

  if (dishThreeCtx?.model && window.THREE) {
    dishThreeCtx.model.rotation.y = window.THREE.MathUtils.degToRad(appState.dish3DRotY);
    dishThreeCtx.model.rotation.x = window.THREE.MathUtils.degToRad(appState.dish3DRotX);
  }
}

function resetDish3DRotation() {
  stopAutoSpin();
  const previewObj = getActivePreviewItem();
  applyShapeProfileToState(previewObj?.shapeProfile);
  if (dishThreeCtx?.model && window.THREE) {
    dishThreeCtx.model.rotation.x = window.THREE.MathUtils.degToRad(appState.dish3DRotX);
    dishThreeCtx.model.rotation.y = window.THREE.MathUtils.degToRad(appState.dish3DRotY);
  }
  renderCurrentTabView();
}

function pauseAutoSpinTimer() {
  if (spinIntervalId) {
    clearInterval(spinIntervalId);
    spinIntervalId = null;
  }
}

function stopAutoSpin() {
  appState.dish3DAutoSpin = false;
  pauseAutoSpinTimer();
}

function startAutoSpin() {
  pauseAutoSpinTimer();
  appState.dish3DAutoSpin = true;
  spinIntervalId = setInterval(() => {
    appState.dish3DRotY = ((appState.dish3DRotY + 2 + 540) % 360) - 180;
    if (dishThreeCtx?.model && window.THREE) {
      dishThreeCtx.model.rotation.y = window.THREE.MathUtils.degToRad(appState.dish3DRotY);
    }
  }, 45);
}

function toggleDish3DAutoSpin() {
  if (appState.dish3DAutoSpin) {
    userPausedSpin = true;
    stopAutoSpin();
  } else {
    userPausedSpin = false;
    startAutoSpin();
  }
  renderCurrentTabView();
}

async function initDishGLBViewer(stage, modelUrl, shapeProfileKey = 'box_compact') {
  disposeDishThreeViewer();
  stage.innerHTML = `<div class="text-xs font-bold text-bando-muted">3D 模型載入中...</div>`;
  const profile = appState.serviceMode === 'frozen'
    ? getFrozenShapeProfile(shapeProfileKey)
    : getShapeProfile(shapeProfileKey);

  try {
    const THREE_MOD = await import('three');
    const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
    window.THREE = THREE_MOD;

    const width = stage.clientWidth || 320;
    const height = stage.clientHeight || 240;

    const scene = new THREE_MOD.Scene();
    const camera = new THREE_MOD.PerspectiveCamera(45, width / height, 0.01, 200);
    camera.position.set(0, 0.35, 3.8);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE_MOD.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    stage.innerHTML = '';
    stage.appendChild(renderer.domElement);

    const ambientLight = new THREE_MOD.AmbientLight(0xffffff, 1.3);
    scene.add(ambientLight);

    const dirLight = new THREE_MOD.DirectionalLight(0xffffff, 1.8);
    dirLight.position.set(3, 5, 4);
    scene.add(dirLight);

    const loader = new GLTFLoader();
    loader.load(
      modelUrl,
      (gltf) => {
        const model = gltf.scene;
        model.updateMatrixWorld(true);

        const originalBox = new THREE_MOD.Box3().setFromObject(model);
        const originalCenter = originalBox.getCenter(new THREE_MOD.Vector3());
        const originalSize = originalBox.getSize(new THREE_MOD.Vector3());
        const maxDim = Math.max(originalSize.x, originalSize.y, originalSize.z) || 1;
        const scale = profile.fitScale / maxDim;

        model.scale.setScalar(scale);
        model.position.set(
          -originalCenter.x * scale,
          -originalCenter.y * scale + profile.yOffsetFactor,
          -originalCenter.z * scale
        );
        model.rotation.x = THREE_MOD.MathUtils.degToRad(appState.dish3DRotX);
        model.rotation.y = THREE_MOD.MathUtils.degToRad(appState.dish3DRotY);
        model.updateMatrixWorld(true);
        scene.add(model);

        const fittedBox = new THREE_MOD.Box3().setFromObject(model);
        const sphere = fittedBox.getBoundingSphere(new THREE_MOD.Sphere());
        const radius = Math.max(sphere.radius, 0.1);
        const halfFov = THREE_MOD.MathUtils.degToRad(camera.fov * 0.5);
        const fitDistance = (radius / Math.sin(halfFov)) * profile.distanceFactor;
        camera.position.set(0, radius * profile.cameraYFactor, fitDistance);
        camera.near = Math.max(0.01, fitDistance - radius * 3);
        camera.far = fitDistance + radius * 6;
        camera.lookAt(0, 0, 0);
        camera.updateProjectionMatrix();

        if (dishThreeCtx) dishThreeCtx.model = model;
      },
      undefined,
      (err) => {
        console.error('GLB 載入失敗：', err);
        stage.innerHTML = `<div class="text-xs font-bold text-red-700">3D 模型載入失敗，請檢查檔案路徑</div>`;
      }
    );

    const resizeObserver = new ResizeObserver(() => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(stage);

    let rafId = 0;
    const renderLoop = () => {
      rafId = requestAnimationFrame(renderLoop);
      renderer.render(scene, camera);
    };
    renderLoop();

    dishThreeCtx = { scene, camera, renderer, model: null, rafId, resizeObserver };
  } catch (err) {
    console.error('Three.js 初始化失敗：', err);
    stage.innerHTML = `<div class="text-xs font-bold text-red-700">無法載入 3D 元件</div>`;
  }
}

function bindDish3DStageGesture() {
  if (!userPausedSpin) appState.dish3DAutoSpin = true;

  const stage = document.getElementById('dish-3d-stage');
  if (!stage) return;

  const previewObj = getActivePreviewItem();
  if (previewObj?.model3d) {
    initDishGLBViewer(stage, previewObj.model3d, previewObj.shapeProfile);
  } else {
    disposeDishThreeViewer();
  }

  let dragging = false;
  let lastX = 0;
  let lastY = 0;

  stage.addEventListener('pointerdown', (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    stopAutoSpin();
    stage.setPointerCapture(e.pointerId);
  });

  stage.style.touchAction = 'none';
  stage.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    adjustDish3DRotation(dx * 0.6, dy * 0.4);
  });

  const endDrag = () => { dragging = false; };
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  if (appState.dish3DAutoSpin) startAutoSpin();
}

function buildBanquetMenuLeftRightHTML() {
  const b = appState.banquet;
  const activeIndex = Math.max(0, MENU_CATEGORIES.findIndex(c => c.id === appState.activeCourseId));
  const activeCat = MENU_CATEGORIES[activeIndex] || MENU_CATEGORIES[0];
  const prevCat = activeIndex > 0 ? MENU_CATEGORIES[activeIndex - 1] : null;
  const nextCat = activeIndex < MENU_CATEGORIES.length - 1 ? MENU_CATEGORIES[activeIndex + 1] : null;

  const selectedDishId = b.selectedDishes[activeCat.id];
  const { dish: previewDishObj } = findDishById(appState.previewDishId || selectedDishId);
  const has3DModel = !!previewDishObj.model3d;

  return `
    <div class="space-y-6 tab-fade-in">
      <div class="flex flex-wrap items-end justify-between gap-3 pb-4 border-b border-bando-gold/30">
        <div>
          <h2 class="font-serif text-2xl sm:text-3xl font-black text-bando-ink mt-1">選擇 12 道辦桌手路菜</h2>
          <p class="text-sm text-bando-muted mt-1">每道菜皆可自由選擇或「此道不選 → 下一道」，送出訂單時不限制必須選滿。</p>
        </div>
      </div>

      ${buildBudgetStatusBannerHTML()}

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="order-1 lg:order-2 lg:col-span-5 surface-blend rounded-3xl p-4 flex flex-col justify-between gap-3 self-start">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-bold text-bando-red">${previewDishObj.artSymbol} 菜品 3D 展示台（依菜色形狀調整・可拖曳旋轉）</span>
            <div class="flex items-center gap-1.5">
              <button type="button" onclick="toggleDish3DAutoSpin()"
                class="px-2.5 py-1 rounded-lg text-xs font-bold border border-bando-gold/40 bg-white hover:bg-amber-50 cursor-pointer">
                ${appState.dish3DAutoSpin ? '暫停自轉' : '自動旋轉'}
              </button>
              <button type="button" onclick="resetDish3DRotation()"
                class="px-2.5 py-1 rounded-lg text-xs font-bold border border-bando-gold/40 bg-white hover:bg-amber-50 cursor-pointer">
                重設視角
              </button>
            </div>
          </div>

          <div id="dish-3d-stage"
            class="w-full h-56 sm:h-64 rounded-2xl bg-gradient-to-b from-bando-paper to-amber-100/60 border border-bando-gold/30 flex items-center justify-center overflow-hidden select-none cursor-grab active:cursor-grabbing"
            style="perspective: 800px;">
            ${has3DModel ? '' : `
              <div class="w-36 h-36 rounded-3xl bg-white/95 border-2 border-bando-gold shadow-xl flex flex-col items-center justify-center p-2.5 text-center">
                <div class="text-4xl mb-1">${previewDishObj.artSymbol}</div>
                <div class="font-serif font-bold text-xs text-bando-ink line-clamp-2">${escapeHtml(previewDishObj.shortName)}</div>
                <div class="text-xs font-black text-bando-red mt-0.5">$${previewDishObj.price.toLocaleString()}</div>
              </div>
            `}
          </div>

          <div class="space-y-1">
            <h4 class="font-serif font-black text-base text-bando-ink">${previewDishObj.artSymbol} ${escapeHtml(previewDishObj.name)}</h4>
            <p class="text-xs text-bando-muted leading-relaxed">${escapeHtml(previewDishObj.desc)}</p>
          </div>
        </div>

        <div class="order-2 lg:order-1 lg:col-span-7 space-y-5">
          <!-- 分頁列：手機滑動切換，不顯示左右箭頭 -->
          <div id="course-tabs-bar" class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            ${MENU_CATEGORIES.map(cat => {
              const isCurrentCat = cat.id === activeCat.id;
              const hasChosen = !!b.selectedDishes[cat.id];
              return `
                <button id="course-tab-${cat.id}" type="button" onclick="selectCourseCategory('${cat.id}')"
                  class="shrink-0 px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border cursor-pointer
                  ${isCurrentCat
                    ? 'bg-bando-red text-white border-bando-red'
                    : 'bg-white/80 text-bando-ink border-bando-gold/30 hover:border-bando-red'}">
                  <span>${cat.icon}</span>
                  <span>${cat.step}</span>
                  <span>${escapeHtml(cat.title)}</span>
                  ${hasChosen ? `<span class="w-2 h-2 rounded-full ${isCurrentCat ? 'bg-bando-lightGold' : 'bg-bando-jade'}"></span>` : ''}
                </button>
              `;
            }).join('')}
          </div>

          <div id="course-selection-panel" class="surface-blend rounded-3xl p-5 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span class="text-xs font-bold text-bando-red">${activeCat.step}・${escapeHtml(activeCat.auspicious)}</span>
                <h3 class="font-serif text-xl font-black text-bando-ink">${activeCat.icon} ${escapeHtml(activeCat.title)}</h3>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-xs text-bando-muted">${selectedDishId ? '已選菜色（可再點取消）' : '目前為：不選'}</span>
                <button type="button" onclick="skipDishAndNext('${activeCat.id}')"
                  class="px-3 py-1.5 rounded-xl border border-bando-gold/50 bg-white hover:bg-amber-50 text-xs font-bold text-bando-ink cursor-pointer">
                  此道不選 → 下一道
                </button>
              </div>
            </div>

            <div class="space-y-3">
              ${activeCat.dishes.map(d => {
                const isSelected = selectedDishId === d.id;
                const isPreviewing = previewDishObj.id === d.id;
                return `
                  <div onclick="previewDish('${d.id}')"
                    class="rounded-2xl p-4 border cursor-pointer ${isSelected
                      ? 'bg-amber-50/90 border-bando-red ring-1 ring-bando-red/40'
                      : isPreviewing
                        ? 'bg-white border-bando-gold'
                        : 'bg-white/75 border-bando-gold/25 hover:bg-white'}">
                    <div class="flex items-start justify-between gap-3">
                      <div class="space-y-1">
                        <div class="flex flex-wrap items-center gap-2">
                          <span class="font-serif font-bold text-base text-bando-ink">${d.artSymbol} ${escapeHtml(d.name)}</span>
                          <span class="text-[11px] px-2 py-0.5 rounded-full bg-bando-paper text-bando-muted font-bold">${escapeHtml(d.badge)}</span>
                          <span class="text-[11px] px-2 py-0.5 rounded-full bg-stone-100 text-stone-700 font-bold">${escapeHtml(d.dietary)}</span>
                        </div>
                        <p class="text-xs text-bando-muted leading-relaxed">${escapeHtml(d.desc)}</p>
                      </div>
                      <div class="text-right shrink-0 space-y-2">
                        <div class="font-serif font-black text-base text-bando-red">$${d.price.toLocaleString()}</div>
                        <button type="button" onclick="event.stopPropagation(); selectDish('${activeCat.id}', '${d.id}')"
                          class="px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${isSelected
                            ? 'bg-bando-jade text-white'
                            : 'bg-bando-red hover:bg-bando-darkRed text-white'}">
                          ${isSelected ? '✓ 已選此道' : '選用此道'}
                        </button>
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            <!-- 保留下方電腦版切換上一道／下一道按鈕 -->
            <div class="hidden lg:flex items-center justify-between pt-3 border-t border-bando-gold/25">
              <button
                id="course-prev-step-btn"
                type="button"
                onclick="navigateCourseStep(-1)"
                ${!prevCat ? 'disabled' : ''}
                class="px-4 py-2 rounded-xl border border-bando-gold/45 bg-white text-xs font-bold text-bando-ink flex items-center gap-1.5 transition
                ${!prevCat ? 'opacity-35 cursor-not-allowed' : 'hover:bg-amber-50 hover:border-bando-red cursor-pointer'}"
              >
                <span>←</span>
                <span>${prevCat ? `上一道：${prevCat.step} ${escapeHtml(prevCat.title)}` : '已是第 1 道'}</span>
              </button>

              <span id="course-step-counter" class="text-xs font-bold text-bando-muted">${activeIndex + 1} / ${MENU_CATEGORIES.length}</span>

              <button
                id="course-next-step-btn"
                type="button"
                onclick="navigateCourseStep(1)"
                ${!nextCat ? 'disabled' : ''}
                class="px-4 py-2 rounded-xl border border-bando-gold/45 bg-white text-xs font-bold text-bando-ink flex items-center gap-1.5 transition
                ${!nextCat ? 'opacity-35 cursor-not-allowed' : 'hover:bg-amber-50 hover:text-white hover:border-bando-red cursor-pointer'}"
              >
                <span>${nextCat ? `下一道：${nextCat.step} ${escapeHtml(nextCat.title)}` : '已是最後一道'}</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function updateFrozenField(field, value) {
  appState.frozen[field] = value;
  saveStateToStorage();
  renderNavigationAndBadges();
  if (appState.activeTab === 'customer_info') {
    renderCurrentTabView();
  }
}

function updateFrozenQuantity(productId, delta) {
  const current = parseInt(appState.frozen.itemQuantities[productId], 10) || 0;
  appState.frozen.itemQuantities[productId] = Math.max(0, current + delta);
  appState.frozenPreviewId = productId;
  saveStateToStorage();
  renderNavigationAndBadges();
  renderCurrentTabView();
}

function selectFrozenPreview(productId) {
  pauseAutoSpinTimer();
  appState.frozenPreviewId = productId;
  saveStateToStorage();
  renderCurrentTabView();
}

function handleFrozenFormSubmit(event) {
  event.preventDefault();
  appState.hasUserChosenMode = true;
  saveStateToStorage();
  switchTab('mode_options');
  showToast('已儲存收件資料，前往挑選冷凍品項', '🧊');
}

function buildFrozenCustomerInfoHTML() {
  const f = appState.frozen;
  return `
    <div class="max-w-3xl mx-auto space-y-8 tab-fade-in">
      <div class="pb-4 border-b border-bando-gold/30">
        <h2 class="font-serif text-2xl sm:text-3xl font-black text-bando-ink mt-1">冷凍宅配收件資料</h2>
        <p class="text-sm text-bando-muted mt-1">填寫收件人資訊與到貨時段，低溫冷凍配送到府。</p>
      </div>

      <form onsubmit="handleFrozenFormSubmit(event)" class="space-y-6">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div class="min-w-0">
            <label class="block text-xs font-bold text-bando-muted mb-1.5">收件人姓名 *</label>
            <input type="text" required value="${escapeHtml(f.recipientName)}"
              onchange="updateFrozenField('recipientName', this.value)"
              onkeydown="if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); updateFrozenField('recipientName', this.value); }"
              placeholder="王小明"
              class="w-full min-w-0 rounded-xl bg-white/80 border border-bando-gold/35 px-3.5 py-2.5 text-sm font-bold text-bando-ink focus:border-bando-frost focus:bg-white focus:outline-none" />
          </div>
          <div class="min-w-0">
            <label class="block text-xs font-bold text-bando-muted mb-1.5">收件手機 *</label>
            <input type="tel" required value="${escapeHtml(f.recipientPhone)}"
              onchange="updateFrozenField('recipientPhone', this.value)"
              onkeydown="if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); updateFrozenField('recipientPhone', this.value); }"
              placeholder="0912-345-678"
              class="w-full min-w-0 rounded-xl bg-white/80 border border-bando-gold/35 px-3.5 py-2.5 text-sm font-bold text-bando-ink focus:border-bando-frost focus:bg-white focus:outline-none" />
          </div>
          <div class="min-w-0">
            <label class="block text-xs font-bold text-bando-muted mb-1.5">指定到貨日期 *</label>
            <input type="text" inputmode="numeric" required value="${escapeHtml(f.deliveryDate || '')}"
              placeholder="YYYY-MM-DD（例：2026-12-25）"
              onchange="updateFrozenField('deliveryDate', this.value.trim())"
              onkeydown="if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); updateFrozenField('deliveryDate', this.value.trim()); }"
              class="w-full min-w-0 rounded-xl bg-white/80 border border-bando-gold/35 px-3.5 py-2.5 text-sm font-bold text-bando-ink focus:border-bando-frost focus:bg-white focus:outline-none" />
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="min-w-0">
            <label class="block text-xs font-bold text-bando-muted mb-1.5">配送時段</label>
            <select onchange="updateFrozenField('deliverySlot', this.value)"
              class="w-full min-w-0 rounded-xl bg-white/80 border border-bando-gold/35 px-3.5 py-2.5 text-sm font-bold text-bando-ink focus:border-bando-frost focus:bg-white focus:outline-none">
              <option value="不指定時段" ${f.deliverySlot === '不指定時段' ? 'selected' : ''}>不指定時段</option>
              <option value="上午 13:00 前" ${f.deliverySlot === '上午 13:00 前' ? 'selected' : ''}>上午 13:00 前</option>
              <option value="下午 13:00-18:00" ${f.deliverySlot === '下午 13:00-18:00' ? 'selected' : ''}>下午 13:00-18:00</option>
            </select>
          </div>
          <div class="min-w-0">
            <label class="block text-xs font-bold text-bando-muted mb-1.5">箱數</label>
            <input type="number" min="1" max="50" value="${escapeHtml(String(f.boxCount || 1))}"
              onchange="updateFrozenField('boxCount', Math.max(1, parseInt(this.value, 10) || 1))"
              onkeydown="if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); updateFrozenField('boxCount', Math.max(1, parseInt(this.value, 10) || 1)); }"
              class="w-full min-w-0 rounded-xl bg-white/80 border border-bando-gold/35 px-3.5 py-2.5 text-sm font-bold text-bando-ink focus:border-bando-frost focus:bg-white focus:outline-none" />
          </div>
        </div>

        <div>
          <label class="block text-xs font-bold text-bando-muted mb-1.5">收件地址 *</label>
          <input type="text" required value="${escapeHtml(f.deliveryAddress)}"
            onchange="updateFrozenField('deliveryAddress', this.value)"
            onkeydown="if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); updateFrozenField('deliveryAddress', this.value); }"
            placeholder="請填寫完整縣市、區、路街門牌"
            class="w-full rounded-xl bg-white/80 border border-bando-gold/35 px-3.5 py-2.5 text-sm font-bold text-bando-ink focus:border-bando-frost focus:bg-white focus:outline-none" />
        </div>

        <div>
          <label class="block text-xs font-bold text-bando-muted mb-1.5">代收與配送備註</label>
          <input type="text" value="${escapeHtml(f.storageNote)}"
            onchange="updateFrozenField('storageNote', this.value)"
            onkeydown="if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); updateFrozenField('storageNote', this.value); }"
            class="w-full rounded-xl bg-white/80 border border-bando-gold/35 px-3.5 py-2.5 text-sm font-bold text-bando-ink focus:border-bando-frost focus:bg-white focus:outline-none" />
        </div>

        <div>
          <label class="block text-xs font-bold text-bando-muted mb-1.5">LINE ID（選填）</label>
          <input type="text" value="${escapeHtml(f.lineId || '')}"
            onchange="updateFrozenField('lineId', this.value.trim())"
            onkeydown="if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); updateFrozenField('lineId', this.value.trim()); }"
            placeholder="方便傳送確認單"
            class="w-full rounded-xl bg-white/80 border border-bando-gold/35 px-3.5 py-2.5 text-sm font-bold text-bando-ink focus:border-bando-frost focus:bg-white focus:outline-none" />
          <p class="text-xs font-bold text-red-700 mt-1.5">※ 請務必加入上方綠色官方 LINE，並將 LINE ID 留清楚以便一對一溝通調整</p>
        </div>

        <div class="pt-2 flex justify-end">
          <button type="submit"
            class="px-7 py-3.5 rounded-xl bg-bando-frost hover:bg-sky-800 text-white font-serif font-bold text-base shadow cursor-pointer">
            儲存並挑選冷凍品項 →
          </button>
        </div>
      </form>
    </div>
  `;
}

function buildFrozenProductsHTML() {
  const f = appState.frozen;
  const totals = calculateFrozenTotals();
  const activeProd = FROZEN_PRODUCTS.find(p => p.id === appState.frozenPreviewId) || FROZEN_PRODUCTS[0];
  const has3DModel = !!activeProd.model3d;

  return `
    <div class="space-y-6 tab-fade-in">
      <div class="flex flex-wrap items-end justify-between gap-3 pb-4 border-b border-bando-gold/30">
        <div>
          <h2 class="font-serif text-2xl sm:text-3xl font-black text-bando-ink mt-1">挑選冷凍手路菜品項</h2>
          <p class="text-sm text-bando-muted mt-1">左側點擊任一菜色區塊可於右側查看 3D 展示；單筆滿 $3,500 免冷凍運費，未滿每箱運費 $290（目前預估總額 $${totals.grandTotal.toLocaleString()}）。</p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="order-1 lg:order-2 lg:col-span-5 surface-blend rounded-3xl p-4 flex flex-col justify-between gap-3 self-start">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-bold text-bando-frost">${activeProd.artSymbol} 菜品 3D 展示台（依菜色形狀調整・可拖曳旋轉）</span>
            <div class="flex items-center gap-1.5">
              <button type="button" onclick="toggleDish3DAutoSpin()"
                class="px-2.5 py-1 rounded-lg text-xs font-bold border border-bando-gold/40 bg-white hover:bg-amber-50 cursor-pointer">
                ${appState.dish3DAutoSpin ? '暫停自轉' : '自動旋轉'}
              </button>
              <button type="button" onclick="resetDish3DRotation()"
                class="px-2.5 py-1 rounded-lg text-xs font-bold border border-bando-gold/40 bg-white hover:bg-amber-50 cursor-pointer">
                重設視角
              </button>
            </div>
          </div>

          <div id="dish-3d-stage"
            class="w-full h-56 sm:h-64 rounded-2xl bg-gradient-to-b from-bando-paper to-sky-100/50 border border-bando-gold/30 flex items-center justify-center overflow-hidden select-none cursor-grab active:cursor-grabbing"
            style="perspective: 800px;">
            ${has3DModel ? '' : `
              <div class="w-36 h-36 rounded-3xl bg-white/95 border-2 border-bando-gold shadow-xl flex flex-col items-center justify-center p-2.5 text-center">
                <div class="text-4xl mb-1">${activeProd.artSymbol}</div>
                <div class="font-serif font-bold text-xs text-bando-ink line-clamp-2">${escapeHtml(activeProd.shortName)}</div>
                <div class="text-xs font-black text-bando-frost mt-0.5">$${activeProd.price.toLocaleString()}</div>
              </div>
            `}
          </div>

          <div class="space-y-1">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-bando-frost">${activeProd.artSymbol} ${activeProd.step}・${escapeHtml(activeProd.tag)}</span>
              <span class="font-serif font-black text-base text-bando-frost">$${activeProd.price.toLocaleString()}</span>
            </div>
            <h4 class="font-serif font-black text-base text-bando-ink">${activeProd.artSymbol} ${escapeHtml(activeProd.name)}</h4>
            <p class="text-xs text-bando-muted leading-relaxed">${escapeHtml(activeProd.desc || '')}</p>
            ${activeProd.spec ? `<p class="text-xs text-bando-muted leading-relaxed">${escapeHtml(activeProd.spec)}</p>` : ''}
          </div>
        </div>

        <div class="order-2 lg:order-1 lg:col-span-7 space-y-3">
          ${FROZEN_PRODUCTS.map(prod => {
            const qty = Math.max(0, parseInt(f.itemQuantities[prod.id], 10) || 0);
            const isPreviewing = activeProd.id === prod.id;
            return `
              <div onclick="selectFrozenPreview('${prod.id}')"
                class="surface-blend rounded-2xl p-4 border cursor-pointer ${isPreviewing
                  ? 'border-bando-frost ring-1 ring-bando-frost/40 bg-sky-50/40'
                  : 'border-bando-gold/25 hover:bg-white/90'}">
                <div class="flex items-start justify-between gap-3">
                  <div class="space-y-1">
                    <div class="flex flex-wrap items-center gap-2">
                      <span class="text-[11px] font-bold px-2 py-0.5 rounded-md bg-bando-frost/10 text-bando-frost">${prod.step}</span>
                      <span class="font-serif font-bold text-base text-bando-ink">${prod.artSymbol} ${escapeHtml(prod.name)}</span>
                      <span class="text-[11px] px-2 py-0.5 rounded-full bg-sky-100 text-bando-frost font-bold">${escapeHtml(prod.tag)}</span>
                    </div>
                    <p class="text-xs text-bando-muted leading-relaxed">${escapeHtml(prod.desc || '')}</p>
                    ${prod.spec ? `<p class="text-xs text-bando-muted">${escapeHtml(prod.spec)}</p>` : ''}
                  </div>
                  <div class="text-right shrink-0 space-y-2" onclick="event.stopPropagation()">
                    <div class="font-serif font-black text-base text-bando-red">$${prod.price.toLocaleString()}</div>
                    <div class="inline-flex items-center gap-1.5">
                      <button type="button" onclick="updateFrozenQuantity('${prod.id}', -1)"
                        class="w-7 h-7 rounded-lg bg-white border border-bando-gold/40 font-bold text-bando-ink hover:bg-amber-50 cursor-pointer">－</button>
                      <span class="w-7 text-center font-bold text-sm">${qty}</span>
                      <button type="button" onclick="updateFrozenQuantity('${prod.id}', 1)"
                        class="w-7 h-7 rounded-lg bg-bando-frost text-white font-bold hover:bg-sky-800 cursor-pointer">＋</button>
                    </div>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

function buildTeamIntroHTML() {
  const pillars = [
    {
      title: '擁有的核心優勢',
      badge: 'Core Strengths',
      icon: '🏆',
      accentClass: 'text-bando-red',
      tagClass: 'bg-bando-red/10 text-bando-red',
      items: [
        '具備豐富外燴經驗，能快速進駐各類戶外場域',
        '道地總鋪師手藝與精準火候、用料實在',
        '支援特殊賓客、全素桌與過敏飲食客製調整'
      ]
    },
    {
      title: '營運方式',
      badge: 'Operations',
      icon: '⚙️',
      accentClass: 'text-bando-frost',
      tagClass: 'bg-sky-100 text-bando-frost',
      items: [
        '雙軌服務：現場辦桌外燴＋急速冷凍調理包宅配',
        '依桌數、場地條件與預算彈性搭配菜色與出菜時程',
        '線上快速整合訂單及查看訂單紀錄'
      ]
    },
    {
      title: '目標方向',
      badge: 'Vision & Goals',
      icon: '🎯',
      accentClass: 'text-bando-jade',
      tagClass: 'bg-emerald-100 text-bando-jade',
      items: [
        '讓辦桌文化走入更多家庭聚會、喜宴、壽宴與尾牙',
        '穩定冷凍宅配品質，讓外地或小家庭也能輕鬆圍爐',
        '持續優化出菜效率與服務細節，成為在地信賴首選'
      ]
    }
  ];

  return `
    <div class="max-w-5xl mx-auto space-y-6 tab-fade-in">
      <div class="pb-4 border-b border-bando-gold/30 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p class="text-xs font-bold tracking-wider text-bando-red uppercase">🏮 團隊介紹</p>
          <h2 class="font-serif text-3xl sm:text-4xl font-black text-bando-ink mt-1">家家藝術外燴</h2>
          <p class="text-sm text-bando-muted mt-1.5">
            傳承台灣古早味辦桌手藝與現炒火候，兼具宴席排場與冷凍宅配便利性。
          </p>
        </div>
        <div class="flex items-center gap-2">
          <button type="button" onclick="switchTab('customer_info')"
            class="px-4 py-2.5 rounded-xl bg-bando-red hover:bg-bando-darkRed text-white text-xs sm:text-sm font-bold cursor-pointer">
            前往填寫預約資料 →
          </button>
        </div>
      </div>

      <div class="surface-blend rounded-3xl p-5 sm:p-6 space-y-4">
        <div class="flex items-center justify-between gap-2 pb-2 border-b border-bando-gold/20">
          <h3 class="font-serif text-lg sm:text-xl font-black text-bando-darkRed">👨‍🍳 總鋪師介紹</h3>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5 md:divide-x md:divide-bando-gold/20">
          <div class="flex flex-col sm:flex-row items-center sm:items-start gap-4">
            <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-bando-paper border border-bando-gold/40 shrink-0 flex items-center justify-center">
              <img
                id="chef-img-1"
                src="m.jpg"
                alt="秀惠姊"
                class="w-full h-full object-cover"
                onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
              />
              <span class="hidden w-full h-full items-center justify-center text-4xl">👨‍🍳</span>
            </div>
            <div class="space-y-1 text-center sm:text-left">
              <span class="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-bando-paper text-bando-red">
                主廚・傳統手路菜掌杓
              </span>
              <h4 class="font-serif text-base sm:text-lg font-black text-bando-ink">秀惠姊</h4>
              <p class="text-xs sm:text-sm text-bando-muted leading-relaxed">
                深耕台灣辦桌與宴席料理逾二十年，擅長古早味封肉、扁魚海鮮羹與大火快炒火候掌控，堅持高湯慢熬與當日新鮮食材選用。
              </p>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row items-center sm:items-start gap-4 md:pl-5">
            <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-bando-paper border border-bando-gold/40 shrink-0 flex items-center justify-center">
              <img
                id="chef-img-2"
                src="f.jpg"
                alt="林坤彬(彬仔)"
                class="w-full h-full object-cover"
                onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
              />
              <span class="hidden w-full h-full items-center justify-center text-4xl">🧑‍🍳</span>
            </div>
            <div class="space-y-1 text-center sm:text-left">
              <span class="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-bando-paper text-bando-red">
                二廚・掌杓及宴會控場
              </span>
              <h4 class="font-serif text-base sm:text-lg font-black text-bando-ink">林坤彬(彬仔)</h4>
              <p class="text-xs sm:text-sm text-bando-muted leading-relaxed">
                負責現場出菜節奏協調、菜色擺盤美學，讓現場辦桌與宅配年菜都能維持一致的道地風味。
              </p>
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        ${pillars.map(col => `
          <div class="surface-blend rounded-3xl p-5 flex flex-col justify-between space-y-4">
            <div class="space-y-3">
              <div class="flex items-center justify-between gap-2">
                <h3 class="font-serif text-lg font-black ${col.accentClass}">${col.icon} ${escapeHtml(col.title)}</h3>
                <span class="text-[11px] font-bold px-2 py-0.5 rounded-full ${col.tagClass}">${escapeHtml(col.badge)}</span>
              </div>
              <ul class="space-y-2.5 text-xs sm:text-sm text-bando-ink leading-relaxed">
                ${col.items.map(point => `
                  <li class="flex items-start gap-2">
                    <span class="text-bando-gold font-black mt-0.5">✦</span>
                    <span>${escapeHtml(point)}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function buildAdminLoginTabHTML() {
  return `
    <div class="max-w-md mx-auto surface-blend rounded-3xl p-6 sm:p-8 space-y-5 tab-fade-in">
      <h2 class="font-serif text-2xl font-black text-bando-ink">🔐 總舖師後台登入</h2>
      <p class="text-xs text-bando-muted">請輸入後台帳號與密碼以管理預約訂單。</p>
      <p class="text-xs text-bando-muted">此頁面屬工作人員專用，請勿濫用。</p>
      <form onsubmit="handleAdminLogin(event)" class="space-y-4">
        <div>
          <label class="block text-xs font-bold text-bando-muted mb-1">帳號</label>
          <input id="admin-user-input" type="text" required autocomplete="username"
            class="w-full rounded-xl bg-white border border-bando-gold/40 px-3.5 py-2.5 text-sm font-bold" />
        </div>
        <div>
          <label class="block text-xs font-bold text-bando-muted mb-1">密碼</label>
          <input id="admin-pass-input" type="password" required autocomplete="current-password"
            class="w-full rounded-xl bg-white border border-bando-gold/40 px-3.5 py-2.5 text-sm font-bold" />
        </div>
        <button type="submit" class="w-full py-3 rounded-xl bg-bando-red text-white font-bold text-sm cursor-pointer">登入後台</button>
      </form>
    </div>
  `;
}

function handleAdminLogin(e) {
  e.preventDefault();
  const userEl = document.getElementById('admin-user-input');
  const passEl = document.getElementById('admin-pass-input');
  const u = (userEl?.value || '').trim();
  const p = passEl?.value || '';

  const VALID_USER = 'admin';
  const VALID_PASS = '1234';

  if (u === VALID_USER && p === VALID_PASS) {
    appState.isAdminLoggedIn = true;
    appState.adminUser = u;
    appState.activeTab = 'admin_login';
    saveStateToStorage();
    renderNavigationAndBadges();
    renderCurrentTabView();
    showToast('已登入後台', '🔐');
  } else {
    showToast('帳號或密碼錯誤', '❌');
  }
}

function getOrderServiceType(order) {
  if (!order || typeof order !== 'object') return 'banquet';

  const raw = String(order.serviceMode || order.mode || order.type || '').toLowerCase();
  if (raw.includes('frozen') || raw.includes('宅配') || raw.includes('冷凍') || raw.includes('台配')) {
    return 'frozen';
  }
  if (raw.includes('banquet') || raw.includes('辦桌') || raw.includes('一桌')) {
    return 'banquet';
  }

  const orderId = String(order.orderId || '').toUpperCase();
  if (orderId.startsWith('FZ-')) return 'frozen';
  if (orderId.startsWith('BQ-')) return 'banquet';

  if (Array.isArray(order.items) || order.boxCount) return 'frozen';
  return 'banquet';
}

function switchAdminStatsMode(mode) {
  if (mode !== 'banquet' && mode !== 'frozen') return;
  adminStatsMode = mode;
  activeSellerOrderId = null;
  rejectingOrderId = null;

  if (typeof renderCurrentTabView === 'function') {
    renderCurrentTabView();
  }
  syncAdminStatsButtonsUI();
}

function getFilteredAdminOrders(orders = []) {
  return (Array.isArray(orders) ? orders : []).filter(
    order => order && typeof order === 'object' && getOrderServiceType(order) === adminStatsMode
  );
}

function summarizeAdminOrders(orders = []) {
  const filtered = getFilteredAdminOrders(orders);
  const acceptedCount = filtered.filter(
    o => o?.sellerDecision === 'accepted' || o?.sellerAccepted === true || o?.status === '已接單' || o?.status === 'accepted' || o?.status === 'confirmed'
  ).length;
  const rejectedCount = filtered.filter(
    o => o?.sellerDecision === 'rejected' || o?.status === '不接單' || o?.status === 'rejected' || o?.status === 'declined'
  ).length;
  const pendingCount = Math.max(0, filtered.length - acceptedCount - rejectedCount);

  return {
    mode: adminStatsMode,
    orders: filtered,
    totalCount: filtered.length,
    acceptedCount,
    rejectedCount,
    pendingCount
  };
}

function syncAdminStatsButtonsUI() {
  const btnBanquet = document.getElementById('admin-stat-btn-banquet');
  const btnFrozen = document.getElementById('admin-stat-btn-frozen');
  if (!btnBanquet || !btnFrozen) return;

  const inactiveClass =
    'px-4 py-2 rounded-xl text-xs sm:text-sm font-serif font-bold transition cursor-pointer bg-transparent text-bando-ink/75 hover:text-bando-ink';

  if (adminStatsMode === 'banquet') {
    btnBanquet.className =
      'px-4 py-2 rounded-xl text-xs sm:text-sm font-serif font-bold transition cursor-pointer bg-bando-red text-white shadow-xs';
    btnFrozen.className = inactiveClass;
  } else {
    btnBanquet.className = inactiveClass;
    btnFrozen.className =
      'px-4 py-2 rounded-xl text-xs sm:text-sm font-serif font-bold transition cursor-pointer bg-sky-700 text-white shadow-xs';
  }
}

window.clearAllBackendOrders = function () {
  saveBackendOrders([]);
  activeSellerOrderId = null;
  rejectingOrderId = null;
  renderCurrentTabView();
  showToast('已清空所有訂單', '🗑️');
};

window.confirmSellerAcceptOrder = function (orderId) {
  const orders = window.getBackendOrders();
  const target = orders.find(o => o?.orderId === orderId);
  if (!target) return;

  target.sellerAccepted = true;
  target.sellerDecision = 'accepted';
  target.status = '已接單';
  target.rejectReason = '';
  rejectingOrderId = null;

  saveBackendOrders(orders);
  syncOrderStatusToCustomer(target);
  renderCurrentTabView();
  showToast(`已確認接單：${orderId}（已同步通知顧客）`, '✅');
};

window.openSellerRejectBox = function (orderId) {
  rejectingOrderId = rejectingOrderId === orderId ? null : orderId;
  renderCurrentTabView();
};

window.submitSellerRejectOrder = function (orderId) {
  const inputEl = document.getElementById(`reject-reason-input-${orderId}`);
  const reason = inputEl ? inputEl.value.trim() : '';
  if (!reason) {
    showToast('請先填寫不接單原因備註', '⚠️');
    inputEl?.focus();
    return;
  }

  const orders = window.getBackendOrders();
  const target = orders.find(o => o?.orderId === orderId);
  if (!target) return;

  target.sellerAccepted = false;
  target.sellerDecision = 'rejected';
  target.status = '不接單';
  target.rejectReason = reason;
  rejectingOrderId = null;

  saveBackendOrders(orders);
  syncOrderStatusToCustomer(target);
  renderCurrentTabView();
  showToast('已回覆不接單並傳送備註給顧客', '📩');
};

window.deleteSellerOrder = function (orderId) {
  const orders = window.getBackendOrders();
  const target = orders.find(o => o?.orderId === orderId);
  if (!target) return;

  const modeText = getOrderServiceType(target) === 'frozen' ? '冷凍宅配' : '一桌菜色';
  const ok = window.confirm(`確定要刪除這筆【${modeText}】訂單（${orderId}）嗎？`);
  if (!ok) return;

  const nextOrders = orders.filter(o => o?.orderId !== orderId);
  if (activeSellerOrderId === orderId) activeSellerOrderId = null;
  if (rejectingOrderId === orderId) rejectingOrderId = null;
  saveBackendOrders(nextOrders);
  renderCurrentTabView();
  showToast(`已刪除【${modeText}】訂單 ${orderId}`, '🗑️');
};

window.selectSellerOrderDetail = function (orderId) {
  activeSellerOrderId = activeSellerOrderId === orderId ? null : orderId;
  renderCurrentTabView();
};

function formatSimpleDishName(rawLabel) {
  const str = String(rawLabel || '').trim();
  const idx = str.indexOf('：');
  if (idx === -1) return str;
  const prefix = str.slice(0, idx).trim();
  const dishName = str.slice(idx + 1).trim();
  const emojiMatch = prefix.match(/^([^\u4e00-\u9fa5A-Za-z0-9\s]+)/);
  const icon = emojiMatch ? `${emojiMatch[1]} ` : '';
  return `${icon}${dishName}`;
}

function renderOrderDishChips(order) {
  const isFrozen = getOrderServiceType(order) === 'frozen';

  if (isFrozen && Array.isArray(order?.items) && order.items.length > 0) {
    return order.items.map(it => `
      <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-50 border border-sky-200 text-sm sm:text-base font-bold text-bando-ink">
        <span>${escapeHtml(it.name || '冷凍品項')}</span>
        <span class="text-bando-frost font-black">×${Number(it.qty || 1)}</span>
      </span>
    `).join('');
  }

  if (Array.isArray(order?.selectedDishNames) && order.selectedDishNames.length > 0) {
    return order.selectedDishNames.map(raw => `
      <span class="inline-flex items-center px-3 py-1.5 rounded-xl bg-bando-paper border border-bando-gold/40 text-sm sm:text-base font-bold text-bando-ink">
        ${escapeHtml(formatSimpleDishName(raw))}
      </span>
    `).join('');
  }

  const fallbackList = String(order?.summaryText || '')
    .split('、')
    .map(s => formatSimpleDishName(s))
    .filter(Boolean);

  if (!fallbackList.length) {
    return `<span class="text-sm text-bando-muted">無菜色明細</span>`;
  }

  return fallbackList.map(label => `
    <span class="inline-flex items-center px-3 py-1.5 rounded-xl bg-bando-paper border border-bando-gold/40 text-sm sm:text-base font-bold text-bando-ink">
      ${escapeHtml(label)}
    </span>
  `).join('');
}

function getOrderDishesAndMaterials(order) {
  if (!order || typeof order !== 'object') {
    return { dishes: [], materials: [] };
  }

  if (getOrderServiceType(order) === 'frozen') {
    const items = Array.isArray(order.items) ? order.items.filter(Boolean) : [];
    const dishes = items.map(it => ({
      name: it.name || '冷凍品項',
      qtyText: `${it.qty || 1} 包`
    }));
    const totalPacks = dishes.reduce((sum, d) => sum + (parseInt(d.qtyText, 10) || 1), 0) || 1;
    const materials = [
      { name: '冷凍調理包主料', amount: `${totalPacks} 包` },
      { name: '保冷箱與冷媒包', amount: `${Math.max(1, Number(order.boxCount) || 1)} 組` }
    ];
    return {
      dishes: dishes.length ? dishes : [{ name: order.summaryText || '冷凍宅配品項', qtyText: '1 批' }],
      materials
    };
  }

  const tables = Math.max(1, Number(order.tableCount) || 1);
  const dishNames = Array.isArray(order.selectedDishNames) && order.selectedDishNames.length
    ? order.selectedDishNames.filter(Boolean)
    : ['辦桌手路菜組合'];

  const dishes = dishNames.map(name => ({
    name,
    qtyText: `${tables} 份（${tables} 桌）`
  }));

  const materials = [
    { name: '海鮮與主菜食材', amount: `${tables} 桌份` },
    { name: '高湯底料與辛香料', amount: `${tables * 2} 鍋份` },
    { name: '青菜與擺盤配料', amount: `${tables} 桌份` }
  ];

  return { dishes, materials };
}

window.buildAdminDashboardHTML = function () {
  const allOrders = (typeof window.getBackendOrders === 'function' ? window.getBackendOrders() : [])
    .filter(o => o && typeof o === 'object');
  const stats = summarizeAdminOrders(allOrders);
  const orders = stats.orders;
  const modeLabel = adminStatsMode === 'frozen' ? '宅配' : '辦桌';

  return `
    <div class="space-y-6 tab-fade-in">
      <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-bando-gold/30">
        <div>
          <h2 class="font-serif text-2xl font-black text-bando-ink">📋 賣家接單與備料後台（${modeLabel}）</h2>
          <p class="text-xs text-bando-muted">
            ${modeLabel}訂單 ${stats.totalCount} 筆｜已接單 ${stats.acceptedCount} 筆・不接單 ${stats.rejectedCount} 筆・待確認 ${stats.pendingCount} 筆
          </p>
        </div>
        <div class="flex items-center gap-2">
          <button type="button" onclick="clearAllBackendOrders()"
            class="px-3.5 py-2 rounded-xl bg-amber-100 text-bando-darkRed text-xs font-bold cursor-pointer">清空全部訂單</button>
          <button type="button" onclick="activeSellerOrderId=null;rejectingOrderId=null;appState.isAdminLoggedIn=false;saveStateToStorage();renderCurrentTabView();"
            class="px-4 py-2 rounded-xl bg-stone-200 text-stone-800 text-xs font-bold cursor-pointer">登出</button>
        </div>
      </div>

      <div class="inline-flex items-center p-1 rounded-2xl bg-bando-paper border border-bando-gold/40 gap-1">
        <button
          type="button"
          id="admin-stat-btn-banquet"
          onclick="switchAdminStatsMode('banquet')"
          class="px-4 py-2 rounded-xl text-xs sm:text-sm font-serif font-bold transition cursor-pointer"
        >
          🍽️ 統計辦桌
        </button>
        <button
          type="button"
          id="admin-stat-btn-frozen"
          onclick="switchAdminStatsMode('frozen')"
          class="px-4 py-2 rounded-xl text-xs sm:text-sm font-serif font-bold transition cursor-pointer"
        >
          🧊 統計宅配
        </button>
      </div>

      ${orders.length === 0 ? `
        <div class="surface-blend rounded-2xl p-6 text-center text-sm text-bando-muted">
          目前沒有「${modeLabel}」訂單。你可以切換另一個統計分頁查看，或先回前台送出對應模式的訂單。
        </div>
      ` : `
        <div class="space-y-3">
          ${orders.map(o => {
            const decision = o?.sellerDecision || (o?.sellerAccepted ? 'accepted' : 'pending');
            const isSelected = activeSellerOrderId === o?.orderId;
            const isRejecting = rejectingOrderId === o?.orderId;
            const isFrozen = getOrderServiceType(o) === 'frozen';
            const detailInfo = isSelected ? getOrderDishesAndMaterials(o) : null;

            return `
              <div onclick="selectSellerOrderDetail('${escapeHtml(o?.orderId || '')}')"
                class="surface-blend rounded-2xl p-4 space-y-2.5 text-sm cursor-pointer border ${isSelected ? 'border-bando-red ring-1 ring-bando-red/40 bg-amber-50/40' : 'border-bando-gold/25 hover:bg-white/80'}">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="font-bold flex flex-wrap items-center gap-1.5">
                    <span class="text-xs px-2 py-0.5 rounded-full ${isFrozen ? 'bg-sky-100 text-bando-frost' : 'bg-bando-red/10 text-bando-red'}">
                      ${isFrozen ? '🧊 宅配' : '🍽️ 辦桌'}
                    </span>
                    <span>${escapeHtml(o?.orderId || '')}・${escapeHtml(o?.customerTitle || '')}</span>
                    ${o?.isEdited ? '<span class="text-[11px] px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 font-bold">顧客已修正覆蓋</span>' : ''}
                  </div>

                  <div class="flex flex-wrap items-center gap-1.5" onclick="event.stopPropagation()">
                    <button type="button" onclick="confirmSellerAcceptOrder('${escapeHtml(o?.orderId || '')}')"
                      class="px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${decision === 'accepted' ? 'bg-emerald-700 text-white ring-2 ring-emerald-300' : 'bg-emerald-600 hover:bg-emerald-700 text-white'}">
                      ${decision === 'accepted' ? '✓ 已確認接單' : '確認接單'}
                    </button>
                    <button type="button" onclick="openSellerRejectBox('${escapeHtml(o?.orderId || '')}')"
                      class="px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${decision === 'rejected' ? 'bg-red-700 text-white ring-2 ring-red-300' : 'bg-amber-600 hover:bg-amber-700 text-white'}">
                      ${decision === 'rejected' ? '✕ 已設為不接單' : '不接單'}
                    </button>
                    <button type="button" onclick="deleteSellerOrder('${escapeHtml(o?.orderId || '')}')"
                      class="px-2.5 py-1 rounded-lg text-xs font-bold bg-stone-200 text-stone-700 hover:bg-stone-300 cursor-pointer">刪除</button>
                  </div>
                </div>

                <div class="text-xs text-bando-muted">${escapeHtml(o?.scheduleInfo || '')}｜${escapeHtml(o?.locationInfo || '')}</div>

                ${decision === 'rejected' && o?.rejectReason ? `
                  <div class="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-900">
                    <strong>不接單原因：</strong>${escapeHtml(o.rejectReason)}
                  </div>
                ` : ''}

                ${isRejecting ? `
                  <div onclick="event.stopPropagation()" class="rounded-xl bg-amber-50 border border-bando-gold/50 p-3 space-y-2">
                    <label class="block text-xs font-bold text-bando-darkRed">請填寫不接單原因（將回傳顯示於顧客的訂購紀錄中）：</label>
                    <textarea id="reject-reason-input-${escapeHtml(o?.orderId || '')}" rows="2"
                      placeholder="例：當日該時段外燴檔期已滿，建議改約晚宴或調整日期"
                      class="w-full rounded-lg bg-white border border-bando-gold/40 p-2 text-xs text-bando-ink focus:outline-none focus:border-bando-red">${escapeHtml(o?.rejectReason || '')}</textarea>
                    <div class="flex justify-end gap-2">
                      <button type="button" onclick="openSellerRejectBox('${escapeHtml(o?.orderId || '')}')"
                        class="px-3 py-1 rounded-lg bg-stone-200 text-xs font-bold text-stone-700 cursor-pointer">取消</button>
                      <button type="button" onclick="submitSellerRejectOrder('${escapeHtml(o?.orderId || '')}')"
                        class="px-3.5 py-1 rounded-lg bg-bando-red text-white text-xs font-bold cursor-pointer">送出不接單原因</button>
                    </div>
                  </div>
                ` : ''}

                <div class="bg-white/85 rounded-xl px-3.5 py-3 border border-bando-gold/25 flex flex-wrap gap-2">
                  ${renderOrderDishChips(o)}
                </div>

                <div class="flex items-center justify-between text-xs font-bold text-bando-red">
                  <span>${isSelected ? '收合菜色與材料細項 ▲' : '點擊查看包含哪些菜與所需材料 ▼'}</span>
                  <span class="text-sm sm:text-base font-black">$${Number(o?.grandTotal || 0).toLocaleString()}</span>
                </div>

                ${isSelected && detailInfo ? `
                  <div onclick="event.stopPropagation()" class="mt-2 pt-3 border-t border-bando-gold/30 bg-white rounded-2xl p-4 space-y-4 shadow-2xs">
                    <div class="space-y-2">
                      <div class="text-sm font-bold text-bando-darkRed">🍽️ 包含哪些菜 / 哪些料理</div>
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        ${detailInfo.dishes.map(d => `
                          <div class="rounded-xl bg-bando-paper/70 border border-bando-gold/25 px-4 py-2.5 flex items-center justify-between text-sm sm:text-base">
                            <span class="font-bold text-bando-ink">${escapeHtml(formatSimpleDishName(d.name))}</span>
                            <span class="font-bold text-bando-red">${escapeHtml(d.qtyText)}</span>
                          </div>
                        `).join('')}
                      </div>
                    </div>

                    <div class="space-y-2">
                      <div class="text-sm font-bold text-bando-darkRed">🧺 總共需要哪些材料與分量</div>
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        ${detailInfo.materials.map(m => `
                          <div class="rounded-xl bg-amber-50/70 border border-bando-gold/30 px-4 py-2.5 flex items-center justify-between text-sm sm:text-base">
                            <span class="font-bold text-bando-ink">${escapeHtml(m.name)}</span>
                            <span class="font-black text-bando-darkRed">${escapeHtml(m.amount)}</span>
                          </div>
                        `).join('')}
                      </div>
                    </div>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `}
    </div>
  `;
};

function buildOrderSummaryText() {
  if (appState.serviceMode === 'banquet') {
    const b = appState.banquet;
    const t = calculateBanquetTotals();
    const chosenLines = MENU_CATEGORIES.map(cat => {
      const d = cat.dishes.find(item => item.id === b.selectedDishes[cat.id]);
      return `・${cat.icon} ${cat.step} ${cat.title}：${d ? `${d.artSymbol} ${d.name} ($${d.price.toLocaleString()})` : '未選'}`;
    }).join('\n');

    return [
      '【家家藝術外燴｜一桌菜色預約確認單】',
      appState.editingOrderId ? `編輯單號：${appState.editingOrderId}` : '',
      `主家：${b.customerName || '未填'}（${b.customerPhone || '未填'}）`,
      `日期時段：${b.eventDate}｜${b.banquetTime}`,
      `活動類型：${b.banquetType || '未填'}｜正式桌數：${t.tableCount} 桌｜場地類型：${b.venueType}`,
      `預算設定：${t.hasBudget ? `每桌 $${t.perTableBudget.toLocaleString()}（整場 $${t.totalBudget.toLocaleString()}）` : '不限預算'}`,
      `建議道數：${t.recommendedCourses} 道（目前已選 ${t.selectedCount} 道）`,
      `場地地址：${b.venueAddress || '未填'}`,
      '--- 所選菜色 ---',
      chosenLines,
      '--- 金額試算 ---',
      `單桌小計：$${t.perTablePrice.toLocaleString()} × ${t.tableCount} 桌 = $${t.dishesTotal.toLocaleString()}`,
      t.hasBudget
        ? (t.isOverBudget
          ? `⚠️ 超過預算：整場超出 $${t.totalDiff.toLocaleString()}（每桌超出 $${t.perTableDiff.toLocaleString()}）`
          : `✅ 預算內：整場尚餘 $${Math.abs(t.totalDiff).toLocaleString()}`)
        : ''
    ].filter(Boolean).join('\n');
  }

  const f = appState.frozen;
  const t = calculateFrozenTotals();
  const itemLines = FROZEN_PRODUCTS
    .map(p => ({ p, qty: Math.max(0, parseInt(f.itemQuantities[p.id], 10) || 0) }))
    .filter(x => x.qty > 0)
    .map(x => `・${x.p.artSymbol} ${x.p.step} ${x.p.name} × ${x.qty}（$${(x.p.price * x.qty).toLocaleString()}）`)
    .join('\n') || '・尚未選擇冷凍品項';

  return [
    '【家家藝術外燴｜冷凍宅配預約確認單】',
    appState.editingOrderId ? `編輯單號：${appState.editingOrderId}` : '',
    `收件人：${f.recipientName || '未填'}（${f.recipientPhone || '未填'}）`,
    `到貨日期：${f.deliveryDate}（${f.deliverySlot}）｜${t.boxCount} 箱`,
    `收件地址：${f.deliveryAddress || '未填'}`,
    '--- 冷凍品項 ---',
    itemLines,
    `商品小計：$${t.itemsSubtotal.toLocaleString()}｜運費：$${t.shippingFee.toLocaleString()}`,
    `預估總額：$${t.grandTotal.toLocaleString()}`
  ].filter(Boolean).join('\n');
}

function updateCopyButtonLabel() {
  const copyBtn = document.getElementById('copy-line-text-btn');
  if (copyBtn) {
    copyBtn.innerHTML = '<span>📋</span><span>複製文字</span>';
  }
}

function generateOrderModal() {
  const modal = document.getElementById('order-modal');
  const body = document.getElementById('modal-content-body');
  if (!modal || !body) return;

  const text = buildOrderSummaryText();
  const t = calculateBanquetTotals();

  body.innerHTML = `
    ${appState.editingOrderId ? `
      <div class="rounded-2xl px-4 py-3 text-xs sm:text-sm font-bold border bg-indigo-50 border-indigo-300 text-indigo-950">
        ✏️ 送出後將以最新內容覆蓋原本的訂單編號：${escapeHtml(appState.editingOrderId)}
      </div>
    ` : ''}
    ${appState.serviceMode === 'banquet' && t.hasBudget ? `
      <div class="rounded-2xl px-4 py-3 text-xs sm:text-sm font-bold border ${t.isOverBudget ? 'bg-red-50 border-red-300 text-red-900' : 'bg-emerald-50 border-emerald-300 text-emerald-950'}">
        ${t.isOverBudget
          ? `⚠️ 目前已超預算：整場超出 $${t.totalDiff.toLocaleString()}（每桌超出 $${t.perTableDiff.toLocaleString()}）`
          : `✅ 目前在預算內：整場尚餘 $${Math.abs(t.totalDiff).toLocaleString()}（每桌尚餘 $${Math.abs(t.perTableDiff).toLocaleString()}）`}
      </div>
    ` : ''}
    <pre class="whitespace-pre-wrap text-xs sm:text-sm font-sans text-bando-ink bg-white/80 rounded-2xl p-4 border border-bando-gold/30 leading-relaxed">${escapeHtml(text)}</pre>
  `;

  updateCopyButtonLabel();

  if (!document.getElementById('modal-custom-notice')) {
    const notice = document.createElement('div');
    notice.id = 'modal-custom-notice';
    notice.innerHTML = getCustomerNoticeBoxHTML(true);
    body.appendChild(notice);
  }

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeOrderModal() {
  const modal = document.getElementById('order-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function validateOrderBeforeSubmit() {
  if (appState.serviceMode === 'banquet') {
    const b = appState.banquet || {};
    const missing = [];

    if (!String(b.customerName || '').trim()) missing.push('主家尊姓大名');
    if (!String(b.customerPhone || '').trim()) missing.push('聯絡手機');
    if (!String(b.eventDate || '').trim()) missing.push('宴客日期');
    if (!String(b.banquetTime || '').trim()) missing.push('開席時段');
    if (!(parseInt(b.tableCount, 10) > 0)) missing.push('正式桌數');
    if (!String(b.banquetType || '').trim()) missing.push('活動類型');

    const selectedDishCount = MENU_CATEGORIES.reduce((count, cat) => {
      return count + (b.selectedDishes && b.selectedDishes[cat.id] ? 1 : 0);
    }, 0);

    if (missing.length > 0 || selectedDishCount === 0) {
      const reasons = [];
      if (missing.length > 0) reasons.push(`尚未填寫：${missing.join('、')}`);
      if (selectedDishCount === 0) reasons.push('尚未選擇任何菜色');

      return {
        ok: false,
        message: `資料尚未填寫完整（${reasons.join('；')}），無法送出訂單`,
        targetTab: missing.length > 0 ? 'customer_info' : 'menu_select'
      };
    }

    return { ok: true };
  }

  const f = appState.frozen || {};
  const missing = [];

  if (!String(f.recipientName || '').trim()) missing.push('收件人姓名');
  if (!String(f.recipientPhone || '').trim()) missing.push('收件手機');
  if (!String(f.deliveryDate || '').trim()) missing.push('指定到貨日期');
  if (!String(f.deliveryAddress || '').trim()) missing.push('收件地址');

  const totalFrozenQty = FROZEN_PRODUCTS.reduce((sum, prod) => {
    return sum + Math.max(0, parseInt(f.itemQuantities?.[prod.id], 10) || 0);
  }, 0);

  if (missing.length > 0 || totalFrozenQty === 0) {
    const reasons = [];
    if (missing.length > 0) reasons.push(`尚未填寫：${missing.join('、')}`);
    if (totalFrozenQty === 0) reasons.push('尚未挑選任何冷凍品項');

    return {
      ok: false,
      message: `收件或品項尚未填寫完整（${reasons.join('；')}），無法送出訂單`,
      targetTab: missing.length > 0 ? 'customer_info' : 'mode_options'
    };
  }

  return { ok: true };
}

window.submitOrderToBackend = function () {
  const check = validateOrderBeforeSubmit();
  if (!check.ok) {
    closeOrderModal();
    if (check.targetTab && appState.activeTab !== check.targetTab) {
      switchTab(check.targetTab);
    }
    showToast(check.message, '⚠️');
    return;
  }

  const fullText = buildOrderSummaryText();
  const orders = window.getBackendOrders();
  const custOrders = window.getCustomerOrders();
  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const submittedMode = appState.serviceMode;
  const editingId = appState.editingOrderId || null;
  const existingOrder = editingId
    ? (orders.find(o => o.orderId === editingId) || custOrders.find(o => o.orderId === editingId))
    : null;

  let createdRecord = null;

  if (submittedMode === 'banquet') {
    const b = appState.banquet;
    const t = calculateBanquetTotals();
    const chosenNames = [];
    MENU_CATEGORIES.forEach(cat => {
      const d = cat.dishes.find(item => item.id === b.selectedDishes[cat.id]);
      if (d) chosenNames.push(`${d.artSymbol} ${cat.title}：${d.name}`);
    });

    createdRecord = {
      orderId: editingId || `BQ-${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(orders.length + 1)}`,
      mode: 'banquet',
      serviceMode: 'banquet',
      createdAt: existingOrder?.createdAt || stamp,
      updatedAt: editingId ? stamp : '',
      isEdited: !!editingId,
      sellerAccepted: false,
      sellerDecision: 'pending',
      rejectReason: '',
      status: '待確認是否接單',
      customerTitle: `${b.customerName || '未填主家'}（${b.customerPhone || '未填電話'}）`,
      lineId: b.customerLine || '',
      scheduleInfo: `${b.eventDate}｜${b.banquetTime}（${t.tableCount} 桌）`,
      locationInfo: b.venueAddress || b.venueType || '未填場地',
      tableCount: t.tableCount,
      selectedDishNames: chosenNames,
      grandTotal: t.grandTotal,
      summaryText: chosenNames.length
        ? chosenNames.join('、')
        : `一桌菜色 ${t.selectedCount} 道 × ${t.tableCount} 桌`,
      rawPayload: JSON.parse(JSON.stringify(b))
    };

    appState.banquet = {
      ...appState.banquet,
      customerName: '',
      customerPhone: '',
      customerLine: '',
      venueAddress: '',
      seafoodAllergyNote: '',
      needVegetarianTable: false,
      vegetarianTableCount: 1,
      selectedDishes: {}
    };
    appState.activeCourseId = MENU_CATEGORIES[0].id;
    appState.previewDishId = MENU_CATEGORIES[0].dishes[0].id;
    appState.hasVisitedMenuSelectOnce = false;
  } else {
    const f = appState.frozen;
    const t = calculateFrozenTotals();
    const chosenItems = FROZEN_PRODUCTS
      .map(p => ({ name: p.name, qty: Math.max(0, parseInt(f.itemQuantities[p.id], 10) || 0) }))
      .filter(x => x.qty > 0);

    createdRecord = {
      orderId: editingId || `FZ-${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(orders.length + 1)}`,
      mode: 'frozen',
      serviceMode: 'frozen',
      createdAt: existingOrder?.createdAt || stamp,
      updatedAt: editingId ? stamp : '',
      isEdited: !!editingId,
      sellerAccepted: false,
      sellerDecision: 'pending',
      rejectReason: '',
      status: '待確認是否接單',
      customerTitle: `${f.recipientName || '未填收件人'}（${f.recipientPhone || '未填電話'}）`,
      lineId: f.lineId || '',
      scheduleInfo: `到貨 ${f.deliveryDate}｜${f.deliverySlot}（${t.boxCount} 箱）`,
      locationInfo: f.deliveryAddress || '未填地址',
      boxCount: t.boxCount,
      items: chosenItems,
      grandTotal: t.grandTotal,
      summaryText: chosenItems.length
        ? chosenItems.map(x => `${x.name} ×${x.qty}`).join('、')
        : `冷凍宅配 ${t.totalUnits} 件`,
      rawPayload: JSON.parse(JSON.stringify(f))
    };

    appState.frozen = {
      ...appState.frozen,
      recipientName: '',
      recipientPhone: '',
      deliveryAddress: '',
      storageNote: '',
      lineId: '',
      boxCount: 1,
      itemQuantities: {
        frz_1: 0, frz_2: 0, frz_3: 0,
        frz_4: 0, frz_5: 0, frz_6: 0,
        frz_7: 0, frz_8: 0, frz_9: 0
      }
    };
    appState.frozenPreviewId = FROZEN_PRODUCTS[0].id;
  }

  const fullRecord = {
    ...createdRecord,
    fullSummaryText: fullText
  };

  const nextBackendOrders = editingId
    ? [fullRecord, ...orders.filter(o => o.orderId !== editingId)]
    : [fullRecord, ...orders];
  saveBackendOrders(nextBackendOrders);

  const nextCustomerOrders = editingId
    ? [fullRecord, ...custOrders.filter(o => o.orderId !== editingId)]
    : [fullRecord, ...custOrders];
  try {
    localStorage.setItem(CUSTOMER_ORDERS_KEY, JSON.stringify(nextCustomerOrders));
  } catch (e) {
    console.warn(e);
  }

  expandedCustomerOrderIds[createdRecord.orderId] = true;
  appState.editingOrderId = null;
  saveStateToStorage();
  closeOrderModal();
  renderNavigationAndBadges();
  renderCurrentTabView();
  showToast(editingId ? `已更新訂單 ${createdRecord.orderId} 並覆蓋原單！` : '已送出訂單並清空資料與金額！', '🧧');
};

document.addEventListener('DOMContentLoaded', () => {
  loadGameHighScore();
  loadStateFromStorage();
  appState.activeTab = 'team_intro';
  appState.hasUserChosenMode = false;
  saveStateToStorage();

  document.getElementById('close-modal-btn')?.addEventListener('click', closeOrderModal);
  document.getElementById('order-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'order-modal') closeOrderModal();
  });
  document.getElementById('copy-line-text-btn')?.addEventListener('click', async () => {
    const text = buildOrderSummaryText();
    try {
      await navigator.clipboard.writeText(text);
      showToast('已複製文字', '📋');
    } catch (e) {
      showToast('複製失敗，請手動選取確認單文字', '⚠️');
    }
  });

  renderModeSwitchUI();
  renderNavigationAndBadges();
  renderCurrentTabView();
  updateCopyButtonLabel();
});