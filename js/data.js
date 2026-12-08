// 靜態資料：照 Figma「04 Prototype」頁（蝦皮取件優化 UI）的 icon、商品、門市、訂單

export const ICONS = {
  search: '<path d="M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/><path d="M21 21l-4.3-4.3"/>',
  cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2 2h2.5l2.7 12.4a2 2 0 0 0 2 1.6h9.6a2 2 0 0 0 2-1.6L22.5 7H5.2"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>',
  home: '<path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"/>',
  mall: '<path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v11h16V9"/><path d="M9 20v-6h6v6"/><path d="M3 9h18"/>',
  live: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M22 8l-6 4 6 4Z"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
  package: '<path d="M21 8l-9-5-9 5v8l9 5 9-5Z"/><path d="M3 8l9 5 9-5"/><path d="M12 13v8"/>',
  truck: '<path d="M1 4h14v12H1Z"/><path d="M15 8h4l4 4v4h-8Z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  right: '<path d="M9 18l6-6-6-6"/>',
  left: '<path d="M15 18l-6-6 6-6"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  up: '<path d="M18 15l-6-6-6 6"/>',
  filter: '<path d="M22 3H2l8 9.5V19l4 2v-8.5Z"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  checkCircle: '<circle cx="12" cy="12" r="10"/><path d="M8 12l3 3 5-6"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  qr: '<path d="M3 3h7v7H3Z"/><path d="M14 3h7v7h-7Z"/><path d="M3 14h7v7H3Z"/><path d="M14 14h3v3h-3Z"/><path d="M18 18h3v3h-3Z"/>',
  star: '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2-6.2 3.2L7 14.2 2 9.3l6.9-1Z"/>',
  heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
  x: '<path d="M18 6L6 18M6 6l12 12"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h2M14 6h2M8 10h2M14 10h2M8 14h2M14 14h2"/>',
  house: '<path d="M3 21h18"/><path d="M5 21V10l7-6 7 6v11"/><path d="M10 21v-5h4v5"/>',
  zap: '<path d="M13 2L3 14h9l-1 8 10-12h-9Z"/>',
  coins: '<circle cx="8" cy="8" r="6"/><path d="M18.1 10.4A6 6 0 1 1 10.3 18"/><path d="M7 6h1v4"/>',
  wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  ticket: '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2M13 17v2M13 11v2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  store: '<path d="M2 7l2-4h16l2 4"/><path d="M2 7h20v3a3 3 0 0 1-5 2 3 3 0 0 1-5 0 3 3 0 0 1-5 0 3 3 0 0 1-5-2Z"/><path d="M4 12v9h16v-9"/><path d="M10 21v-5h4v5"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
  barcode: '<path d="M3 5v14M7 5v14M10 5v14M14 5v14M17 5v14M21 5v14"/>',
};

// 商品（E 系列與首頁、商城、直播共用）
export const P = {
  p500: { n: '不鏽鋼保溫瓶 500ml', full: '不鏽鋼保溫瓶 500ml 霧灰｜12 小時保溫保冷', price: 399, img: 'img/cup1.jpg', sold: '已售 1.2 萬', spec: '霧灰、奶油白、墨綠｜500ml、750ml', colors: ['霧灰', '奶油白', '墨綠'], capL: '容量', caps: [['500ml', 0], ['750ml', 60]] },
  v750: { n: '真空保溫瓶 750ml', full: '真空保溫瓶 750ml 墨綠｜24 小時保冷', price: 459, img: 'img/cup2.jpg', sold: '已售 1.2 萬', spec: '墨綠、霧黑、象牙白｜750ml、1000ml', colors: ['墨綠', '霧黑', '象牙白'], capL: '容量', caps: [['750ml', 0], ['1000ml', 80]] },
  cup: { n: '隨行咖啡杯 防漏蓋', full: '隨行咖啡杯 防漏蓋｜單手開合', price: 329, img: 'img/cup3.jpg', sold: '已售 1.2 萬', spec: '珍珠白、石墨黑、霧灰｜360ml、480ml', colors: ['珍珠白', '石墨黑', '霧灰'], capL: '容量', caps: [['360ml', 0], ['480ml', 40]] },
  mac: { n: '馬卡龍保溫瓶', full: '馬卡龍保溫瓶 3 色｜輕量 350g', price: 499, img: 'img/cup4.jpg', sold: '已售 1.2 萬', spec: '蜜桃、薄荷、薰衣草｜500ml、650ml', colors: ['蜜桃', '薄荷', '薰衣草'], capL: '容量', caps: [['500ml', 0], ['650ml', 50]] },
  tee: { n: '純棉短袖 T 恤', full: '純棉短袖 T 恤｜100% 精梳棉', price: 290, img: 'img/shirt.jpg', sold: '已售 1.2 萬', spec: '白色、黑色、灰色｜M、L', colors: ['白色', '黑色', '灰色'], capL: '尺寸', caps: [['M', 0], ['L', 0]], capDefault: 1 },
  s750: { n: '不鏽鋼保溫瓶 750ml', full: '不鏽鋼保溫瓶 750ml 霧灰｜12 小時保溫保冷', price: 459, img: 'img/cup1.jpg', sold: '已售 1.2 萬', spec: '霧灰、奶油白、墨綠｜750ml、1000ml', colors: ['霧灰', '奶油白', '墨綠'], capL: '容量', caps: [['750ml', 0], ['1000ml', 60]] },
  v1000: { n: '真空保溫瓶 1000ml', full: '真空保溫瓶 1000ml 墨綠｜24 小時保冷', price: 539, img: 'img/cup2.jpg', sold: '已售 1.2 萬', spec: '墨綠、霧黑、象牙白｜1000ml、1500ml', colors: ['墨綠', '霧黑', '象牙白'], capL: '容量', caps: [['1000ml', 0], ['1500ml', 100]] },
};
export const CASE = { n: '馬卡龍防摔手機殼', img: 'img/case.jpg' };

// 門市
export const STORES = {
  s711: { n: '7-11 信義公司門市', tag: '公司', tagIc: 'building', addr: '台北市信義區松仁路 100 號', code: 'SP 2026 1201 8842 3', ver: '821' },
  sfm: { n: '全家 永和住家門市', tag: '住家', tagIc: 'house', addr: '新北市永和區永和路二段 50 號', code: 'SP 2026 1202 3388 5', ver: '388' },
  shl: { n: '萊爾富 信義店', addr: '台北市信義區松高路 12 號' },
};

// 訂單：可取貨（ready）與運送中（ship）
export const ORD = {
  4821: { store: 's711', n: '不鏽鋼保溫瓶 500ml', img: 'img/cup1.jpg', spec: '霧灰', due: '期限 12/05，剩 4 天', detailDue: '請在 12/05 前取件，剩 4 天', ready: true },
  1093: { store: 's711', n: '純棉短袖 T 恤', img: 'img/shirt.jpg', spec: '白色 L', due: '期限 12/05，剩 4 天', detailDue: '請在 12/05 前取件，剩 4 天', ready: true },
  7756: { store: 's711', n: '馬卡龍防摔手機殼', img: 'img/case.jpg', spec: 'iPhone 15', due: '期限 12/05，剩 4 天', detailDue: '請在 12/05 前取件，剩 4 天', ready: true },
  3388: { store: 'sfm', n: '隨行咖啡杯 防漏蓋', img: 'img/cup3.jpg', spec: '珍珠白', due: '期限 12/06，剩 5 天', detailDue: '請在 12/06 前取件，剩 5 天', ready: true },
  2290: { store: 's711', n: '馬卡龍保溫瓶', img: 'img/cup4.jpg', spec: '蜜桃', eta: '12/04 到店', etaLong: '預計 12/04（五）到店' },
  5307: { store: 'sfm', n: '真空保溫瓶 750ml', img: 'img/cup2.jpg', spec: '墨綠', eta: '12/03 到店', etaLong: '預計 12/03（四）到店' },
  6614: { store: 'shl', n: '不鏽鋼保溫瓶 750ml', img: 'img/cup1.jpg', spec: '奶油白', eta: '12/06 到店', etaLong: '預計 12/06（日）到店' },
};
export const READY = { s711: ['4821', '1093', '7756'], sfm: ['3388'] };
export const SHIP = { s711: ['2290'], sfm: ['5307'], shl: ['6614'] };

// D6 待出貨、D7 訂單已完成、D10 我的評價（Figma 為固定資料）
export const PENDING = [{ n: '不鏽鋼保溫瓶 500ml', img: 'img/cup1.jpg', sub: '霧灰｜訂單末碼 6120', eta: '預計 12/03（四）到店' }];
export const DONE = [
  { n: '不鏽鋼保溫瓶 500ml', img: 'img/cup1.jpg', sub: '霧灰｜訂單末碼 0917' },
  { n: '純棉短袖 T 恤', img: 'img/shirt.jpg', sub: '白色 L｜訂單末碼 0864' },
  { n: '馬卡龍防摔手機殼', img: 'img/case.jpg', sub: 'iPhone 15｜訂單末碼 0652' },
];
export const REVIEWS = [
  ['不鏽鋼保溫瓶 500ml', 'img/cup1.jpg', '霧灰｜訂單末碼 4821'],
  ['純棉短袖 T 恤', 'img/shirt.jpg', '白色 L｜訂單末碼 1093'],
  ['馬卡龍防摔手機殼', 'img/case.jpg', 'iPhone 15｜訂單末碼 7756'],
  ['隨行咖啡杯 防漏蓋', 'img/cup3.jpg', '珍珠白｜訂單末碼 3388'],
  ['不鏽鋼保溫瓶 500ml', 'img/cup1.jpg', '霧灰｜訂單末碼 0917'],
  ['純棉短袖 T 恤', 'img/shirt.jpg', '白色 L｜訂單末碼 0864'],
  ['馬卡龍防摔手機殼', 'img/case.jpg', 'iPhone 15｜訂單末碼 0652'],
];

// 首頁、搜尋、商城、直播的商品列
export const HOME_GRID = ['p500', 'tee', 'v750', 'cup', 'mac', 's750'];
export const SEARCH_GRID = ['p500', 'v750', 'cup', 'mac', 's750', 'v1000'];
export const MALL_GRID = ['p500', 'v750', 'cup', 'mac', 'tee', 's750'];
export const LIVES = [
  { p: 'p500', img: 'img/cup1.jpg', views: '1.2 萬 人觀看', t: '保溫瓶開箱｜直播限定 85 折', shop: 'Mizu 官方旗艦' },
  { p: 'tee', img: 'img/shirt.jpg', views: '8,604 人觀看', t: '純棉 T 恤一週穿搭', shop: 'Basic 服飾' },
  { p: 'mac', img: 'img/cup4.jpg', views: '5,120 人觀看', t: '馬卡龍色系新品搶先看', shop: 'Pastel 生活' },
  { p: 'cup', img: 'img/cup3.jpg', views: '3,318 人觀看', t: '通勤咖啡杯防漏實測', shop: '隨行選物' },
  { p: 'v750', img: 'img/cup2.jpg', views: '2,975 人觀看', t: '真空保溫瓶 24 小時保冰', shop: 'Mizu 官方旗艦' },
  { p: 'v1000', img: 'img/cup2.jpg', views: '1,846 人觀看', t: '大容量 1000ml 真空瓶開箱', shop: 'Mizu 官方旗艦' },
];

// 7-11 統一條碼的條紋（照 Figma C2 的位置與寬度，280×96）
export const BARS_711 = [[0,2],[4,1],[6,2],[10,1],[14,3],[19,2],[24,3],[28,2],[31,3],[35,3],[40,1],[42,4],[49,1],[52,4],[57,2],[61,3],[65,1],[69,2],[72,3],[76,1],[80,2],[84,1],[88,1],[92,2],[95,3],[100,4],[106,1],[108,2],[111,1],[114,3],[119,4],[124,2],[128,2],[133,2],[137,2],[140,3],[144,2],[149,4],[156,4],[163,3],[168,3],[172,2],[176,1],[179,3],[185,2],[190,1],[193,3],[198,1],[202,2],[207,3],[212,1],[216,4],[221,1],[223,3],[229,3],[235,1],[239,1],[241,1],[243,3],[249,4],[254,2],[257,2],[261,1],[264,1],[266,4],[271,1],[273,3]];
