// 蝦皮取件優化｜可操作原型。畫面、文字、流程照 Figma「蝦皮取件優化 UI」04 Prototype。
import { ICONS, P, STORES, ORD, READY, SHIP, PENDING, DONE, REVIEWS, HOME_GRID, SEARCH_GRID, MALL_GRID, LIVES, BARS_711 } from './data.js?v=6';

const app = document.getElementById('app');
const KEY = 'shopee-pickup-figma-v1';

/* ========== 狀態（對應 Figma 變數：rem* 待取、got* 勾選、bk_* 備份） ========== */
const fresh = () => ({ rem: { 4821: true, 1093: true, 7756: true, 3388: true }, sel: {}, bk: null, open: {}, qr: {}, buy: {}, store: 's711' });
let S = load();
function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.rem) return Object.assign(fresh(), s); } catch (e) {} return fresh(); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

const ready = s => (READY[s] || []).filter(id => S.rem[id]);
const chosen = s => (READY[s] || []).filter(id => S.sel[s] && S.sel[s][id]);
const pickN = () => ready('s711').length + ready('sfm').length;
const dueS = () => ready('s711').length ? '期限剩 4 天' : '期限剩 5 天';
const buyOf = p => S.buy[p] || (S.buy[p] = { c: 0, k: P[p].capDefault || 0, q: 1 });
const unit = p => P[p].price + P[p].caps[buyOf(p).k][1];

/* ========== 小工具 ========== */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ic = (n, cls = '', style = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true"${style ? ` style="${style}"` : ''}>${ICONS[n]}</svg>`;
const img = (src, size, cls = 'thumb') => `<img class="${cls}" src="${src}" alt="" width="${size}" height="${size}" style="width:${size}px;height:${size}px" loading="lazy">`;
const money = n => '$' + n.toLocaleString('en-US');

function bars(s, w = 280, h = 96) {
  let r = '';
  if (s === 's711') r = BARS_711.map(([x, bw]) => `<rect x="${x}" y="0" width="${bw}" height="96"/>`).join('');
  else { let seed = 3388, x = 0; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
    while (x < 276) { const bw = 1 + Math.floor(rnd() * 3.4); r += `<rect x="${x}" y="0" width="${bw}" height="96"/>`; x += bw + 1 + Math.floor(rnd() * 3); } }
  return `<svg class="bars" viewBox="0 0 280 96" preserveAspectRatio="none" width="${w}" height="${h}" fill="#111" role="img" aria-label="取件條碼">${r}</svg>`;
}
function qr(seedStr) {
  let s = 11; for (const ch of seedStr) s = (s * 33 + ch.charCodeAt(0)) % 2147483647; let r = '';
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const f = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" fill="#111"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="#111"/>`;
  for (let y = 0; y < 25; y++) for (let x = 0; x < 25; x++) { const inF = (x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16); if (!inF && rnd() > .5) r += `<rect x="${x}" y="${y}" width="1" height="1" fill="#111"/>`; }
  return `<svg class="qrbig" viewBox="0 0 25 25" shape-rendering="crispEdges" role="img" aria-label="取件 QR Code">${r}${f(0, 0)}${f(18, 0)}${f(0, 18)}</svg>`;
}

/* ========== 共用版塊 ========== */
const sb = (dark) => `<div class="sb${dark ? ' dark' : ''}">9:41</div>`;
const topbar = (t, root) => `<header class="topbar${root ? ' root' : ''}">${sb()}${root ? '' : `<button class="back" data-a="back" aria-label="返回">${ic('left')}</button>`}<h1>${t}</h1></header>`;
const TABS = [['A1', '首頁', 'home'], ['F1', '商城', 'mall'], ['F2', '直播', 'live'], ['D1', '通知', 'bell'], ['D2', '我的', 'user']];
const tabbar = on => `<nav class="tabbar" aria-label="主選單">${TABS.map(([r, l, i], k) => `<button data-tab="${r}" class="${on === k ? 'on' : ''}"${on === k ? ' aria-current="page"' : ''}>${ic(i)}<span>${l}</span></button>`).join('')}</nav>`;
const PT = [['D5', '待付款', 54], ['D6', '待出貨', 54], ['D3', '運送中 3', 66], ['B1', null, 66], ['D7', '訂單已完成', 80], ['D9', '退貨/退款', 76], ['D8', '不成立', 60]];
const ptabs = on => `<nav class="ptabs" aria-label="購買清單分類"><div class="strip">${PT.map(([r, l, w]) => `<button style="width:${w}px" class="${on === r ? 'on' : ''}"${on === r ? ' aria-current="page"' : ` data-rep="${r}"`}>${l || '可取貨 ' + pickN()}</button>`).join('')}</div></nav>`;
const tag = s => STORES[s].tag ? `<span class="tag">${ic(STORES[s].tagIc, 'i14')}${STORES[s].tag}</span>` : '';
const cnt = (icon, label, n, ok) => `<span class="cnt${ok ? ' ok' : ''}">${ic(icon, 'i18')}${label ? `<span>${label}</span>` : ''}<span>${n}</span></span>`;
const pcard = (k, mall) => `<button class="pcard" data-go="E2/${k}"><img src="${P[k].img}" alt="" loading="lazy">${mall ? '<span class="mtag">商城</span>' : ''}<span class="n">${P[k].n}</span><span class="pr">${money(P[k].price)}</span><span class="sold">${mall && k === 's750' ? '已售 8,320' : P[k].sold}</span></button>`;

/* ========== 畫面 ========== */
const V = {};

// A1 首頁｜今日待取
V.A1 = () => {
  const n = pickN(), l711 = ready('s711').length > 0, lH = ready('sfm').length > 0;
  const row = (s, left, nm) => `<span class="r">${left ? ic('store', 'i18', 'color:var(--ok-600)') : ic('truck', 'i18')}<span class="nm">${nm}</span>${s !== 'shl' ? tag(s) : ''}<span class="cs">${left ? cnt('store', '', ready(s).length, true) : ''}${cnt('truck', '', 1)}</span></span>`;
  return `<div class="scr"><div class="body">
  <div class="a1top">${sb()}
    <button class="search" data-go="E1">${ic('search', '', 'color:var(--n900)')}<span>保溫瓶</span></button>
    <span class="ic" style="right:41px" aria-hidden="true">${ic('cart')}</span><span class="ic" style="right:5px" aria-hidden="true">${ic('chat')}</span>
    <div class="promo">雙 11 延長賽｜全站免運</div>
    <div class="quick">${[['zap', '蝦皮直送'], ['truck', '免運'], ['coins', '蝦幣'], ['wallet', '錢包'], ['ticket', '領券']].map(([i, t]) => `<div><i>${ic(i)}</i>${t}</div>`).join('')}</div>
  </div>
  <div class="a1body">
    <button class="pick" data-go="B1" aria-label="${n} 件可取貨，查看購買清單">
      <span class="ib">${ic('store')}</span><span class="tt">${n} 件可取貨</span>
      ${n ? `<span class="due">${ic('clock', 'i18')}${dueS()}</span>` : ''}${ic('right', 'chev')}<span class="line"></span>
      ${row('s711', l711, '7-11 信義公司門市')}${row('sfm', lH, '全家 永和住家門市')}${row('shl', false, '萊爾富 信義店')}
    </button>
    <div><div class="sec-h"><b>每日新發現</b><span>看更多 ›</span></div>
    <div class="grid" style="margin-top:8px">${HOME_GRID.map(k => pcard(k)).join('')}</div></div>
  </div></div>${tabbar(0)}</div>`;
};

// B1 購買清單｜可取貨（依門市分組，可展開）
function storeCard(s) {
  const st = STORES[s], r = ready(s), sh = SHIP[s] || [], open = S.open[s];
  const counts = `${r.length ? cnt('store', '可取', r.length, true) : ''}${sh.length ? cnt('truck', '運送中', sh.length) : ''}${s === 'shl' ? '<span class="eta">到店 12/06</span>' : ''}`;
  const gen = (full) => r.length ? `<button class="gen${full ? ' full' : ''}" data-a="openB2" data-s="${s}">產生統一條碼</button>` : `<span class="wait${full ? ' full' : ''}" role="note">${ic('truck', 'i18')}尚未到店</span>`;
  const hd = `<button class="hd" data-a="fold" data-s="${s}" aria-expanded="${!!open}"><span class="nm">${st.n}${tag(s)}</span>${ic(open ? 'up' : 'down', 'chev')}<span class="st">${counts}</span></button><div class="ln"></div>`;
  if (!open) {
    const th = (r.length ? r : sh).map(id => img(ORD[id].img, 48)).join('');
    return `<section class="sc">${hd}<div class="ft"><div class="thumbs">${th}</div>${gen()}</div></section>`;
  }
  const item = (id, isShip) => `<button class="it" data-go="${isShip ? 'D3' : 'D11/' + id}">${img(ORD[id].img, 40)}<span class="tx"><span class="row-n" style="display:block">${ORD[id].n}</span><span class="row-s" style="display:block">${ORD[id].spec}｜訂單末碼 ${id}</span>${isShip ? '' : `<span class="d">${ic('clock', 'i14')}${ORD[id].due}</span>`}</span>${isShip ? `<span class="eta">${ORD[id].eta}</span>` : ''}</button>`;
  return `<section class="sc open">${hd}<div class="addr">${ic('pin')}${st.addr}</div>
    ${r.length ? `<div class="lbl ok">${ic('store', 'i18')}可取 ${r.length}</div>${r.map(id => item(id)).join('')}` : ''}
    ${sh.length ? `<div class="lbl"${r.length ? ' style="margin-top:16px"' : ''}>${ic('truck', 'i18')}運送中 ${sh.length}</div>${sh.map(id => item(id, true)).join('')}` : ''}
    ${gen(true)}</section>`;
}
V.B1 = () => `<div class="scr">${topbar('購買清單')}${ptabs('B1')}<div class="body"><div class="list">${['s711', 'sfm', 'shl'].map(storeCard).join('')}</div></div>${tabbar(4)}</div>`;

// B2 確認取件（彈窗）
V.B2 = s => {
  const n = chosen(s).length;
  const rows = ready(s).map(id => { const o = ORD[id], on = !!(S.sel[s] && S.sel[s][id]);
    return `<div class="row"><button class="go" data-go="D11/${id}" aria-label="查看 ${o.n} 訂單詳情"></button>${img(o.img, 64)}<span class="row-n">${o.n}</span><span class="row-s">${o.spec}｜訂單末碼 ${id}</span><span class="d">${ic('clock', 'i14')}${o.due}</span>
    <button class="chk" role="checkbox" aria-checked="${on}" aria-label="${on ? '已找到' : '待尋找'}：${o.n}" data-a="tog" data-s="${s}" data-id="${id}"><i>${on ? ic('check', 'i14', 'stroke-width:3') : ''}</i></button></div>`; }).join('');
  return `${V.B1()}<div class="dim" data-a="cancelB2" aria-hidden="true"></div>
  <div class="sheet b2" role="dialog" aria-modal="true" aria-label="要取哪幾件？"><div class="h"><b>要取哪幾件？</b><span>${STORES[s].n}</span></div>${rows}
  <div class="btns"><button class="btn" data-a="gen" data-s="${s}"${n ? '' : ' aria-disabled="true"'}>產生統一條碼（${n} 件）</button><button class="btn gray" data-a="cancelB2">取消</button></div></div>`;
};

// C2 統一條碼
V.C2 = s => {
  const st = STORES[s], ids = chosen(s), n = ids.length, isQR = !!S.qr[s];
  const card = `<button class="bc" data-a="qr" data-s="${s}" aria-label="${isQR ? '改回條碼' : '改用 QR Code'}"><span class="nm">${st.n}</span><span class="once">一次取 ${n} 件</span>
    ${isQR ? qr(st.code) : bars(s)}<span class="code">${st.code}</span><span class="ln"></span>
    <span class="alt">${isQR ? `<span style="width:64px;display:grid;place-items:center">${bars(s, 52, 48)}</span>` : ic('qr', '', 'width:64px;height:64px;stroke-width:1.2')}<span><b>${isQR ? '改回條碼' : '改用 QR Code'}</b><span>驗證碼 末三碼 ${st.ver}</span></span></span></button>`;
  const inc = `<section class="inc"><div class="hr"><div class="l">這個條碼包含<b>共 ${n} 件</b></div><button data-a="back">${ic('left', 'i18')}重新勾選</button></div>
    ${ids.map(id => `<div class="r">${img(ORD[id].img, 64)}<div><div class="row-n">${ORD[id].n}</div><div class="row-s">${ORD[id].spec}｜訂單末碼 ${id}</div></div></div>`).join('')}</section>`;
  return `<div class="scr">${topbar('統一條碼')}${ptabs('B1')}<div class="body"><div class="c2">${card}${inc}</div></div>
  <div class="botbar"><button class="btn" data-a="picked" data-s="${s}">已拿齊 ${n} 件</button></div>${tabbar(4)}</div>`;
};

// C3 取件完成
V.C3 = s => {
  const ids = chosen(s), n = ids.length;
  return `<div class="scr white">${topbar('取件完成')}${ptabs('D7')}<div class="body"><div class="c3">
  <div class="okc">${ic('checkCircle', '', 'width:44px;height:44px')}</div><h2>取件完成</h2><div class="s">${n} 件已取，訂單已完成</div>
  <div class="col"><button class="btn out" data-a="undo">${ic('left', 'i18')}按錯了？回條碼</button>
  <div class="done">${ids.map(id => `<div class="r">${img(ORD[id].img, 46)}${ORD[id].n}${ic('check')}</div>`).join('')}</div>
  <div class="rev">${ic('star')}<b>評價這 ${n} 件商品</b><span>完成評價可得 15 蝦幣</span></div>
  <button class="btn" data-go="D10">去評價</button></div></div></div>${tabbar(4)}</div>`;
};

// C1 推播通知（鎖定畫面）
V.C1 = () => {
  const nt = (top, s, when, t1, t2) => `<button class="nt" style="top:${top}px" data-a="notif" data-s="${s}"><span class="lg">${ic('mall', 'i18')}</span><span class="an">蝦皮購物</span><span class="when">${when}</span><b>${t1}</b><span class="t2">${t2}</span></button>`;
  return `<div class="lock">${sb()}<div class="date">12 月 1 日 星期二</div><div class="time">18:32</div>
  ${nt(300, 's711', '現在', '3 件包裹已到 7-11 信義公司門市', '點開確認取件｜12/05 前取件')}
  ${nt(432, 'sfm', '昨天', '1 件包裹已到 全家 永和住家門市', '點開確認取件｜12/06 前取件')}
  <div class="old"><b>LINE</b><div>媽媽：晚上回來吃飯嗎？</div></div><div class="unl">向上滑動以解鎖</div></div>`;
};

// D1 通知
V.D1 = () => {
  const c = (a, ib, ok, t1, t2, t3, dot) => `<button class="nc" ${a}><span class="bb${ok ? ' ok' : ''}">${ic(ib)}</span><b>${t1}</b><span class="t2">${t2}</span><span class="t3">${t3}</span>${dot ? '<span class="dot" aria-label="未讀"></span>' : ''}</button>`;
  return `<div class="scr">${topbar('通知', true)}<div class="seg"><span class="on">物流</span><span>優惠</span><span>蝦皮更新</span><i></i></div><div class="body"><div class="nlist">
  ${c('data-a="notif" data-s="s711"', 'store', 1, '3 件包裹已到 7-11 信義公司門市', '點開確認取件', '12/01 18:32', 1)}
  ${c('data-a="notif" data-s="sfm"', 'store', 1, '1 件包裹已到 全家 永和住家門市', '點開確認取件', '11/30 14:20', 1)}
  ${c('data-go="D3"', 'truck', 0, '1 件包裹運送中', '預計 12/03 到全家 永和住家門市', '12/01 09:10', 1)}
  ${c('data-go="D7"', 'checkCircle', 1, '訂單已完成', '訂單末碼 0864｜記得給評價領蝦幣', '11/28 20:05')}
  ${c('data-go="D4"', 'building', 0, '常用門市已更新', '公司：7-11 信義公司門市', '11/25 12:40')}
  </div></div>${tabbar(3)}</div>`;
};

// D2 我的
V.D2 = () => {
  const n = pickN();
  const it = (r, i, l, b) => `<button data-go="${r}">${ic(i)}${l}${b ? `<span class="badge">${b}</span>` : ''}</button>`;
  return `<div class="scr"><div class="mehd">${sb()}<span class="av">${ic('user')}</span><b>Amber</b><span>蝦皮會員｜常用 7-11 取貨</span></div><div class="body"><div class="mebody">
  <section class="pur"><b>購買清單</b><button class="all" data-go="B1">查看全部 ›</button><div class="ics">${it('D5', 'wallet', '待付款')}${it('D6', 'package', '待出貨')}${it('D3', 'truck', '運送中', 3)}${it('B1', 'store', '可取貨', n || '')}${it('D10', 'star', '評價')}</div></section>
  <section class="menu"><button class="mr" data-go="D4">${ic('building')}<span class="l">常用門市</span><span class="v">公司與住家</span>${ic('right', 'i18 chev')}</button>
  <div class="mr">${ic('coins')}<span class="l">蝦幣</span><span class="v">1,280</span>${ic('right', 'i18 chev')}</div>
  <div class="mr">${ic('ticket')}<span class="l">優惠券</span><span class="v">5 張可用</span>${ic('right', 'i18 chev')}</div></section>
  </div></div>${tabbar(4)}</div>`;
};

// D3、D5–D9 購買清單其他分頁
const group = (s, rows) => `<div class="sh">${ic('store')}${STORES[s].n}${tag(s)}</div>${rows}`;
const orow = (o, pill, ok) => `<div class="orow"${o.eta ? ' style="min-height:92px"' : ''}>${img(o.img, 64)}<div class="tx"><div class="row-n">${o.n}</div><div class="row-s">${o.sub}</div>${o.eta ? `<div class="eta">${o.eta}</div>` : ''}</div><span class="pill${ok ? ' ok' : ''}">${pill}</span></div>`;
const plist = (on, inner) => `<div class="scr">${topbar('購買清單')}${ptabs(on)}<div class="body">${inner}</div>${tabbar(4)}</div>`;
V.D3 = () => plist('D3', `<div class="olist">${['s711', 'sfm', 'shl'].map(s => group(s, SHIP[s].map(id => orow({ n: ORD[id].n, img: ORD[id].img, sub: `${ORD[id].spec}｜訂單末碼 ${id}`, eta: ORD[id].etaLong }, '運送中')).join(''))).join('')}</div>`);
V.D5 = () => plist('D5', '<div class="empty">目前沒有訂單</div>');
V.D6 = () => plist('D6', `<div class="olist">${group('s711', PENDING.map(o => orow(o, '待出貨')).join(''))}</div>`);
V.D7 = () => plist('D7', `<div class="olist">${group('s711', DONE.map(o => orow(o, '已完成', true)).join(''))}</div>`);
V.D8 = () => plist('D8', '<div class="empty">目前沒有訂單</div>');
V.D9 = () => plist('D9', '<div class="empty">目前沒有退貨/退款</div>');

// D4 常用門市
V.D4 = () => {
  const c = (s, i, ad) => `<div class="stc"><span class="bb">${ic(i)}</span><span class="nm">${STORES[s].n}${tag(s)}</span><span class="ad">${ad}</span><span class="ed">編輯</span></div>`;
  return `<div class="scr">${topbar('常用門市')}<div class="body"><div class="stores"><b>公司與住家</b>${c('s711', 'building', '松仁路 100 號｜距公司 120 m')}${c('sfm', 'house', '永和路二段 50 號｜距家 80 m')}
  <div class="addst">${ic('plus')}新增常用門市（學校等）</div></div></div>${tabbar(4)}</div>`;
};

// D10 我的評價
V.D10 = () => `<div class="scr">${topbar('我的評價')}<div class="subtabs"><span class="on">待評價</span><span>已評價</span><i></i></div><div class="body"><div class="rvl">
  ${REVIEWS.map(([n, im, sub]) => `<div class="rv">${img(im, 64)}<span class="row-n">${n}</span><span class="row-s">${sub}</span><span class="rb" style="line-height:41px">評價</span><span class="coin">可得 5 蝦幣</span></div>`).join('')}
  </div></div>${tabbar(4)}</div>`;

// D11 訂單詳情
V.D11 = id => {
  const o = ORD[id], st = STORES[o.store];
  return `<div class="scr">${topbar('訂單詳情')}<div class="body"><div class="det">
  <div class="stt"><b>可取貨</b><span>${o.detailDue}</span></div>
  <div class="card sto"><div class="l">取件門市</div><div class="n">${st.n}</div><div class="a">${st.addr}</div></div>
  <div class="card itm">${img(o.img, 64)}<div><div class="row-n">${o.n}</div><div class="row-s">${o.spec}｜訂單末碼 ${id}</div></div></div>
  <div class="card kv"><div><span>訂單末碼</span><span>${id}</span></div><div><span>付款方式</span><span>信用卡（已付款）</span></div><div><span>物流</span><span>超商取貨</span></div></div>
  </div></div>${tabbar(4)}</div>`;
};

// E1 搜尋結果
V.E1 = () => `<div class="scr"><header class="e1top">${sb()}<button class="back" data-a="back" aria-label="返回">${ic('left')}</button><div class="search">${ic('search')}<span>保溫瓶</span></div><span class="cart" aria-hidden="true">${ic('cart')}</span></header>
  <div class="sort"><span class="on">綜合</span><span>最新</span><span>熱銷</span><span>價格</span><span class="flt">${ic('filter', 'i18')}篩選</span></div>
  <div class="body"><div class="gridpad"><div class="grid">${SEARCH_GRID.map(k => pcard(k)).join('')}</div></div></div>${tabbar(0)}</div>`;

// E2 商品頁
V.E2 = p => { const x = P[p];
  return `<div class="scr"><div class="body"><div class="e2img"><img src="${x.img}" alt="${x.n}"><button class="bk" data-a="back" aria-label="返回">${ic('left')}</button><span class="sh2" aria-hidden="true">${ic('share', 'i18')}</span><span class="pg">1 / 5</span></div>
  <div class="pinfo"><span class="pr">${money(x.price)}</span><span class="free">免運</span><span class="tt">${x.full}</span>${ic('heart', 'hrt')}<span class="rt">${ic('star', '', 'width:12px;height:12px').repeat(5)}<span>4.9｜已售 1.2 萬</span></span></div>
  <div class="ship">${ic('truck')}<span class="l">運送</span><span class="s">7-11 超商取貨</span><span class="e">預計 12/03 到店</span></div>
  <button class="specrow" data-go="E3/${p}"><span>規格</span><span>${x.spec}</span></button></div>
  <div class="buybar"><span class="sm">${ic('chat')}聊聊</span><span class="sm">${ic('cart')}購物車</span><button class="go" data-go="E3/${p}">直接購買</button></div>${tabbar(0)}</div>`;
};

// E3 選擇規格（彈窗）
V.E3 = p => { const x = P[p], b = buyOf(p);
  const chips = (arr, key, top) => `<div class="chips" style="top:${top}px">${arr.map((v, i) => `<button class="chip${b[key] === i ? ' on' : ''}" aria-pressed="${b[key] === i}" data-a="pickOpt" data-p="${p}" data-k="${key}" data-i="${i}">${v}</button>`).join('')}</div>`;
  return `<div class="e3">${V.E2(p)}<div class="dim" data-a="back" aria-hidden="true"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="選擇規格">
  <img class="pimg" src="${x.img}" alt=""><span class="pr">${money(unit(p))}</span><span class="stk">庫存 238 件</span><button class="cls" data-a="back" aria-label="關閉">${ic('x')}</button>
  <span class="lb" style="top:100px">顏色</span>${chips(x.colors, 'c', 130)}
  <span class="lb" style="top:186px">${x.capL}</span>${chips(x.caps.map(([v, add]) => add ? `${v} +$${add}` : v), 'k', 216)}
  <span class="lb" style="top:274px">數量</span><div class="qty"><button data-a="qty" data-p="${p}" data-d="-1" aria-label="減少"${b.q <= 1 ? ' aria-disabled="true"' : ''}>${ic('minus', 'i18')}</button><span aria-live="polite">${b.q}</span><button data-a="qty" data-p="${p}" data-d="1" aria-label="增加">${ic('plus', 'i18')}</button></div>
  <button class="btn buy" data-go="E4/${p}">直接購買</button></div></div>`;
};

// E4 結帳
V.E4 = p => { const x = P[p], b = buyOf(p), st = STORES[S.store], total = unit(p) * b.q;
  return `<div class="scr">${topbar('結帳')}<div class="body"><div class="co">
  <button class="card st" data-go="E5/${p}">${ic('pin', 'pn')}<span class="l">取件門市</span><span class="n">${st.n}</span><span class="a">${st.addr}</span>${ic('right', 'ch')}</button>
  <div class="card it">${img(x.img, 80)}<span class="n">${x.n}</span><span class="s">${x.colors[b.c]}｜${x.caps[b.k][0]}</span><span class="p">${money(unit(p))}</span><span class="q">x${b.q}</span></div>
  <div class="card pay"><div><span>運費</span><span style="color:var(--ok-600)">$60 → 免運</span></div><div><span>付款方式</span><span>信用卡</span></div><div><span>預計到店</span><span>12/03（四）</span></div><div><span>蝦幣</span><span style="color:var(--n600)">可折 $12</span></div></div>
  </div></div><div class="cobar"><span class="l">總付款金額</span><span class="p">${money(total)}</span><button class="btn" data-go="E6/${p}">下訂單</button></div>${tabbar(0)}</div>`;
};

// E5 選擇取件門市
V.E5 = () => {
  const fav = (s, sub) => `<button class="fav${S.store === s ? ' on' : ''}" data-a="setStore" data-s="${s}" aria-pressed="${S.store === s}"><b>${STORES[s].n}</b><span>${sub}</span><i class="radio"></i></button>`;
  return `<div class="scr">${topbar('選擇取件門市')}<div class="body"><div class="e5"><div class="srch">${ic('search')}搜尋門市名稱或地址</div>
  <h3>常用門市</h3>${fav('s711', '松仁路 100 號｜120 m')}${fav('sfm', '永和路二段 50 號｜80 m')}
  <h3>附近門市</h3>${[['7-11 松仁門市', '350 m'], ['萊爾富 信義店', '420 m'], ['全家 松高店', '510 m']].map(([n, d]) => `<button class="nb" data-a="back">${n}<span>${d}</span></button>`).join('')}
  </div></div>${tabbar(0)}</div>`;
};

// E6 訂單成立
V.E6 = () => `<div class="scr white">${sb(true)}<div class="e6"><div class="okc">${ic('checkCircle', '', 'width:64px;height:64px')}</div><h2>訂單成立</h2>
  <div class="sum"><div style="top:14px;font-size:16px;font-weight:700;line-height:22px">${ic('store', '', 'color:var(--ok-600)')}${STORES[S.store].n}</div>
  <div style="top:60px;font-size:15px;line-height:21px">${ic('truck', '', 'color:var(--n600)')}預計 12/03（四）到店</div>
  <div style="top:102px;font-size:13px;font-weight:500;line-height:18px;color:var(--n600)">${ic('bell')}到店後推播通知</div></div>
  <button class="btn" style="top:560px" data-go="D6">查看訂單</button><button class="btn out" style="top:628px" data-tab="A1">回首頁</button></div>${tabbar(0)}</div>`;

// F1 商城
V.F1 = () => `<div class="scr"><header class="fhd">${sb()}<button class="search" data-go="E1">${ic('search')}<span>搜尋商城</span></button><b>蝦皮商城</b></header><div class="body f1"><div class="gridpad">
  <button class="banner" data-go="E2/v750"><b>品牌週</b><span class="t">全館 9 折起｜滿 $499 免運</span><span class="d">活動到 12/07</span><img src="img/cup2.jpg" alt=""></button>
  <div class="chiprow"><span class="on">全部</span><span>居家生活</span><span>服飾</span><span>3C 配件</span><span>美妝</span></div>
  <h3>品牌旗艦</h3><div class="grid">${MALL_GRID.map(k => pcard(k, true)).join('')}</div></div></div>${tabbar(1)}</div>`;

// F2 直播
V.F2 = () => `<div class="scr"><header class="fhd">${sb()}<button class="search" data-go="E1">${ic('search')}<span>搜尋直播</span></button><b>直播</b></header>
  <div class="ltabs"><span class="on">推薦</span><span>追蹤中</span><span>服飾</span><span>居家</span><i></i></div><div class="body"><div class="lgrid">
  ${LIVES.map(l => `<button class="lc" data-go="E2/${l.p}"><img src="${l.img}" alt="" loading="lazy"><span class="lv"><i></i>LIVE</span><span class="vw">${l.views}</span><span class="t">${l.t}</span><span class="s">${l.shop}</span></button>`).join('')}
  </div></div>${tabbar(2)}</div>`;

/* ========== 路由 ========== */
const valid = r => { const [n, a] = r.split('/'); if (!V[n]) return false;
  if (['B2', 'C2', 'C3'].includes(n)) return !!STORES[a] && READY[a]; if (n === 'D11') return !!(ORD[a] && ORD[a].ready); if (/^E[2-6]$/.test(n)) return !!P[a]; return !a; };
const start = decodeURIComponent(location.hash.slice(1));
let stack = [valid(start) && !/^(B2|C2|C3)/.test(start) ? start : 'A1'];
let lastRoute = '';
history.replaceState({}, '', '#' + stack[0]);
const top = () => stack[stack.length - 1];
function render() {
  const r = top(), [n, a] = r.split('/');
  const keep = r === lastRoute ? [...app.querySelectorAll('.body')].map(b => b.scrollTop) : [];
  app.innerHTML = V[n](a);
  app.querySelectorAll('.body').forEach((b, i) => { b.scrollTop = keep[i] || 0; });
  const on = app.querySelector('.ptabs .on'); if (on) { const pt = on.closest('.ptabs'); pt.scrollLeft = [...on.parentNode.children].indexOf(on) >= 4 ? pt.scrollWidth : 0; }
  if (r !== lastRoute) { const f = app.querySelector('[role="dialog"]') || app.querySelector('h1'); if (f) { f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); } }
  lastRoute = r; save();
}
function go(r) { stack.push(r); history.pushState({}, '', '#' + r); render(); }
function rep(r) { stack[stack.length - 1] = r; history.replaceState({}, '', '#' + r); render(); }
function tab(r) { stack = [r]; history.pushState({}, '', '#' + r); render(); }
function back() { if (stack.length > 1) history.back(); else rep('A1'); }
addEventListener('popstate', () => { if (stack.length > 1) stack.pop(); render(); });

/* ========== 動作（對應 Figma 原型的 reactions） ========== */
function openB2(s) {
  if (!ready(s).length) return go('B1');
  S.sel[s] = {}; ready(s).forEach(id => { S.sel[s][id] = true; });
  go('B2/' + s);
}
const A = {
  back,
  fold: d => { S.open[d.s] = !S.open[d.s]; render(); },
  openB2: d => openB2(d.s),
  notif: d => openB2(d.s),
  tog: d => { const m = S.sel[d.s] || (S.sel[d.s] = {}); m[d.id] = !m[d.id]; render(); },
  gen: d => { if (chosen(d.s).length) go('C2/' + d.s); },
  cancelB2: () => rep('B1'),
  qr: d => { S.qr[d.s] = !S.qr[d.s]; render(); },
  picked: d => { S.bk = { ...S.rem }; chosen(d.s).forEach(id => { S.rem[id] = false; }); go('C3/' + d.s); },
  undo: () => { if (S.bk) S.rem = S.bk; S.bk = null; back(); },
  pickOpt: d => { buyOf(d.p)[d.k] = +d.i; render(); },
  qty: d => { const b = buyOf(d.p); b.q = Math.max(1, Math.min(9, b.q + +d.d)); render(); },
  setStore: d => { S.store = d.s; back(); },
};
app.addEventListener('click', e => {
  const t = e.target.closest('[data-a],[data-go],[data-tab],[data-rep]');
  if (!t || !app.contains(t) || t.getAttribute('aria-disabled') === 'true') return;
  if (t.dataset.a) return A[t.dataset.a](t.dataset);
  if (t.dataset.go) return go(t.dataset.go);
  if (t.dataset.tab) return tab(t.dataset.tab);
  if (t.dataset.rep) return rep(t.dataset.rep);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && app.querySelector('[role="dialog"]')) { e.preventDefault(); /B2/.test(top()) ? rep('B1') : back(); } });

/* ========== 桌機側欄：四條 Figma 流程入口 ========== */
const FLOWS = [['A1', '取件主流程', '首頁 → 購買清單 → 統一條碼 → 取件完成'], ['C1', '推播入口', '鎖定畫面點到店通知，直接確認取件'], ['D2', '我的與購買清單', '我的、各分頁、通知、常用門市'], ['E1', '下單流程（搜尋）', '搜尋 → 商品頁 → 規格 → 結帳']];
document.getElementById('flows').innerHTML = FLOWS.map(([r, b, s]) => `<button class="flow" data-flow="${r}"><b>${b}</b><span>${s}</span></button>`).join('');
document.getElementById('panel').addEventListener('click', e => {
  const f = e.target.closest('[data-flow]'); if (f) { tab(f.dataset.flow); if (innerWidth <= 760) scrollTo({ top: 0, behavior: 'smooth' }); return; }
  if (e.target.closest('#reset')) { S = fresh(); tab('A1'); }
});
function fit() { const ph = document.querySelector('.phone'); ph.style.zoom = innerWidth > 760 ? Math.min(1, (innerHeight - 32) / 820) : ''; }
addEventListener('resize', fit); fit();
render();
