// 蝦皮取件優化｜可操作原型。畫面、文字、流程照 Figma「蝦皮取件優化 UI」04 Prototype；
// Figma 沒畫但使用者自然會點的地方（搜尋、購物車、聊聊、評價、優惠券、門市編輯…）也補上反應。
import { ICONS, P, STORES, ORD, READY, SHIP, PENDING, DONE, REVIEWS, HOME_GRID, MALL_GRID, LIVES, BARS_711,
  HOT, PICKWORDS, SYN, NEARBY, THREADS, QUICK_ASK, COUPONS, COINLOG } from './data.js?v=9';

const app = document.getElementById('app');
const KEY = 'shopee-pickup-figma-v1';

/* ========== 狀態（對應 Figma 變數：rem* 待取、got* 勾選、bk_* 備份（這裡用 last：每家門市最近取走的一批）；其餘為網頁加做的狀態） ========== */
const fresh = () => ({ rem: { 4821: true, 1093: true, 7756: true, 3388: true }, sel: {}, last: {}, open: {}, qr: {}, buy: {}, store: 's711',
  hist: [], cart: [], like: {}, chat: {}, read: {}, nseg: 0, rv: {}, rtab: 0, coins: 1280, coinLog: [], cpn: {}, tags: {}, favs: [], orders: [] });
let S = load();
function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.rem) return Object.assign(fresh(), s); } catch (e) {} return fresh(); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

const ready = s => (READY[s] || []).filter(id => S.rem[id]);
// 已取走的不算進勾選
const chosen = s => ready(s).filter(id => S.sel[s] && S.sel[s][id]);
const lastOf = s => S.last[s] || [];
// 條碼頁、完成頁的網址帶著那一批的訂單末碼（C2/s711/4821-1093），返回或前進時才不會顯示成別批
const idsOf = k => (k || '').split('-').filter(Boolean);
const reviewed = id => REVIEWS.some((r, i) => S.rv[i] && r[2].slice(-4) === id);
// 條碼跟著勾選的組合變：1 件用那件自己的，全選用門市統一條碼，其餘依訂單末碼算出
function codeOf(s, ids) {
  if (ids.length === 1) return { code: ORD[ids[0]].code, ver: ids[0].slice(1), seed: ids[0] };
  if (ids.length === READY[s].length) return { code: STORES[s].code, ver: STORES[s].ver, seed: s };
  const k = String(ids.reduce((a, id) => a + +id, 0) % 10000).padStart(4, '0');
  return { code: `SP 2026 1201 ${k} ${[...k].reduce((a, c) => a + +c, 0) % 10}`, ver: k.slice(1), seed: k };
}
const pickN = () => ready('s711').length + ready('sfm').length;
const dueS = () => ready('s711').length ? '期限剩 4 天' : '期限剩 5 天';
const buyOf = p => S.buy[p] || (S.buy[p] = { c: 0, k: P[p].capDefault || 0, q: 1 });
const unitOf = (p, k) => P[p].price + P[p].caps[k][1];
const unit = p => unitOf(p, buyOf(p).k);
const ord = id => ORD[id] || S.orders.find(o => o.id === id);
const ostate = id => { const o = ord(id); return o.st === 'ready' ? (S.rem[id] ? 'ready' : 'picked') : o.st; };
const tagOf = s => (s in S.tags ? S.tags[s] : STORES[s].tag) || '';
const TAGIC = { 公司: 'building', 住家: 'house', 學校: 'school' };
const cartN = () => S.cart.reduce((a, c) => a + c.q, 0);

/* ========== 小工具 ========== */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ic = (n, cls = '', style = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true"${style ? ` style="${style}"` : ''}>${ICONS[n]}</svg>`;
const img = (src, size, cls = 'thumb') => `<img class="${cls}" src="${src}" alt="" width="${size}" height="${size}" style="width:${size}px;height:${size}px" loading="lazy">`;
const money = n => '$' + n.toLocaleString('en-US');
let toastT;
function toast(msg) { const el = document.getElementById('toast'); if (!el) return; el.textContent = msg; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2000); }

function bars(s, w = 280, h = 96) {
  let r = '';
  if (s === 's711') r = BARS_711.map(([x, bw]) => `<rect x="${x}" y="0" width="${bw}" height="96"/>`).join('');
  else { let seed = +s || 3388, x = 0; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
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

/* ========== 搜尋（商品、訂單、門市） ========== */
const ALLKW = '每日新發現';
const norm = s => String(s).toLowerCase().replace(/[\s\-－]/g, '');
const terms = kw => kw.split(/\s+/).filter(Boolean).map(t => { const n = norm(t); return norm(SYN[t] || SYN[n] || n); }).filter(Boolean);
const hit = (text, kw) => { const t = norm(text), q = terms(kw); return q.length > 0 && q.every(x => t.includes(x)); };
const ptext = k => { const x = P[k]; return [x.n, x.full, x.spec, x.cat, THREADS[x.sh].n, x.kw].join(' '); };
const findP = kw => kw === ALLKW ? Object.keys(P) : Object.keys(P).filter(k => hit(ptext(k), kw));
const ST_L = { ready: '可取貨', picked: '已取件', ship: '運送中', pending: '待出貨', done: '已完成' };
const allOrders = () => [...Object.keys(ORD), ...S.orders.map(o => o.id)];
const findO = kw => kw === ALLKW ? [] : allOrders().filter(id => { const o = ord(id); return hit([o.n, o.spec, id, STORES[o.store].n, ST_L[ostate(id)]].join(' '), kw); });
const B1ST = ['s711', 'sfm', 'shl'];
const findS = kw => kw === ALLKW ? [] : B1ST.filter(s => hit([STORES[s].n, STORES[s].addr, tagOf(s)].join(' '), kw));
const isPick = kw => PICKWORDS.some(w => norm(kw).includes(norm(w)));

/* ========== 共用版塊 ========== */
const sb = (dark) => `<div class="sb${dark ? ' dark' : ''}">9:41</div>`;
const topbar = (t, root, act = 'back') => `<header class="topbar${root ? ' root' : ''}">${sb()}${root ? '' : `<button class="back" data-a="${act}" aria-label="返回">${ic('left')}</button>`}<h1>${t}</h1></header>`;
const TABS = [['A1', '首頁', 'home'], ['F1', '商城', 'mall'], ['F2', '直播', 'live'], ['D1', '通知', 'bell'], ['D2', '我的', 'user']];
const tabbar = on => `<nav class="tabbar" aria-label="主選單">${TABS.map(([r, l, i], k) => `<button data-tab="${r}" class="${on === k ? 'on' : ''}"${on === k ? ' aria-current="page"' : ''}>${ic(i)}<span>${l}</span></button>`).join('')}</nav>`;
const PT = [['D5', '待付款', 54], ['D6', '待出貨', 54], ['D3', '運送中 3', 66], ['B1', null, 66], ['D7', '訂單已完成', 80], ['D9', '退貨/退款', 76], ['D8', '不成立', 60]];
const ptabs = on => `<nav class="ptabs" aria-label="購買清單分類"><div class="strip">${PT.map(([r, l, w]) => `<button style="width:${w}px" class="${on === r ? 'on' : ''}"${on === r ? ' aria-current="page"' : ` data-rep="${r}"`}>${r === 'D6' && S.orders.length ? '待出貨 ' + (PENDING.length + S.orders.length) : l || '可取貨 ' + pickN()}</button>`).join('')}</div></nav>`;
const tag = s => tagOf(s) ? `<span class="tag">${ic(TAGIC[tagOf(s)], 'i14')}${tagOf(s)}</span>` : '';
const cnt = (icon, label, n, ok) => `<span class="cnt${ok ? ' ok' : ''}">${ic(icon, 'i18')}${label ? `<span>${label}</span>` : ''}<span>${n}</span></span>`;
const pcard = (k, mall) => `<button class="pcard" data-go="E2/${k}"><img src="${P[k].img}" alt="" loading="lazy">${mall ? '<span class="mtag">商城</span>' : ''}<span class="n">${P[k].n}</span><span class="pr">${money(P[k].price)}</span><span class="sold">${mall && k === 's750' ? '已售 8,320' : P[k].sold}</span></button>`;
const bdg = n => n ? `<span class="bdg">${n > 99 ? '99+' : n}</span>` : '';
const emp = (icon, t, s, btn = '') => `<div class="emp2"><span class="ei">${ic(icon)}</span><b>${t}</b>${s ? `<span>${s}</span>` : ''}${btn}</div>`;

/* ========== 畫面 ========== */
const V = {};

// A1 首頁｜今日待取
V.A1 = () => {
  const n = pickN(), l711 = ready('s711').length > 0, lH = ready('sfm').length > 0;
  const row = (s, left, nm) => `<span class="r">${left ? ic('store', 'i18', 'color:var(--ok-600)') : ic('truck', 'i18')}<span class="nm">${nm}</span>${s !== 'shl' ? tag(s) : ''}<span class="cs">${left ? cnt('store', '', ready(s).length, true) : ''}${cnt('truck', '', 1)}</span></span>`;
  const Q = [['zap', '蝦皮直送', 'E1/蝦皮直送'], ['truck', '免運', 'CP'], ['coins', '蝦幣', 'W'], ['wallet', '錢包', 'W'], ['ticket', '領券', 'CP']];
  return `<div class="scr"><div class="body">
  <div class="a1top">${sb()}
    <button class="search" data-a="toQ" data-k="">${ic('search', '', 'color:var(--n600)')}<span>保溫瓶</span></button>
    <button class="ic" style="right:41px" data-go="CART" aria-label="購物車${cartN() ? ` ${cartN()} 件` : ''}">${ic('cart')}${bdg(cartN())}</button><button class="ic" style="right:5px" data-go="CL" aria-label="聊聊">${ic('chat')}</button>
    <div class="promo">雙 11 延長賽｜全站免運</div>
    <div class="quick">${Q.map(([i, t, r]) => `<button data-go="${r}"><i>${ic(i)}</i>${t}</button>`).join('')}</div>
  </div>
  <div class="a1body">
    <div class="pick" data-go="B1"><button class="pgo" data-go="B1" aria-label="${n} 件可取貨，查看購買清單"></button>
      <span class="ib">${ic('store')}</span><span class="tt">${n} 件可取貨</span>
      ${n ? `<span class="due">${ic('clock', 'i18')}${dueS()}</span>` : ''}${ic('right', 'chev')}<span class="line"></span>
      <div class="prs" role="group" aria-label="各門市包裹">${row('s711', l711, '7-11 信義公司門市')}${row('sfm', lH, '全家 永和住家門市')}${row('shl', false, '萊爾富 信義店')}</div>
    </div>
    <div><div class="sec-h"><b>每日新發現</b><button data-go="E1/${ALLKW}">看更多 ›</button></div>
    <div class="grid" style="margin-top:8px">${HOME_GRID.map(k => pcard(k)).join('')}</div></div>
  </div></div>${tabbar(0)}</div>`;
};

// B1 購買清單｜可取貨（依門市分組，可展開）
function storeCard(s) {
  const st = STORES[s], r = ready(s), sh = SHIP[s] || [], open = S.open[s];
  const counts = `${r.length ? cnt('store', '可取', r.length, true) : ''}${sh.length ? cnt('truck', '運送中', sh.length) : ''}${s === 'shl' ? '<span class="eta">到店 12/06</span>' : ''}`;
  const etaHint = `${sh.map(id => ORD[id].etaLong).join('、')}，到店後會推播通知`;
  const gen = (full) => r.length ? `<button class="gen${full ? ' full' : ''}" data-a="openB2" data-s="${s}">產生統一條碼</button>` : `<button class="wait${full ? ' full' : ''}" data-hint="${etaHint}">${ic('truck', 'i18')}尚未到店</button>`;
  const hd = `<button class="hd" data-a="fold" data-s="${s}" aria-expanded="${!!open}"><span class="nm">${st.n}${tag(s)}</span>${ic(open ? 'up' : 'down', 'chev')}<span class="st">${counts}</span></button><div class="ln"></div>`;
  if (!open) {
    // 收合時也看得到運送中的商品（貨車角標），不用逐一展開門市找
    const th = r.map(id => img(ORD[id].img, 36)).join('') + sh.map(id => `<span class="tship" role="img" aria-label="運送中：${ORD[id].n}">${img(ORD[id].img, 36)}<i>${ic('truck')}</i></span>`).join('');
    return `<section class="sc" data-sid="${s}">${hd}<div class="ft"><div class="thumbs">${th}</div>${gen()}</div></section>`;
  }
  const item = (id, isShip) => `<button class="it" data-go="D11/${id}">${img(ORD[id].img, 40)}<span class="tx"><span class="row-n" style="display:block">${ORD[id].n}</span><span class="row-s" style="display:block">${ORD[id].spec}｜訂單末碼 ${id}</span>${isShip ? '' : `<span class="d">${ic('clock', 'i14')}${ORD[id].due}</span>`}</span>${isShip ? `<span class="eta">${ORD[id].eta}</span>` : ''}</button>`;
  return `<section class="sc open" data-sid="${s}">${hd}<div class="addr">${ic('pin')}${st.addr}</div>
    ${r.length ? `<div class="lbl ok">${ic('store', 'i18')}可取 ${r.length}</div>${r.map(id => item(id)).join('')}` : ''}
    ${sh.length ? `<div class="lbl"${r.length ? ' style="margin-top:16px"' : ''}>${ic('truck', 'i18')}運送中 ${sh.length}</div>${sh.map(id => item(id, true)).join('')}` : ''}
    ${gen(true)}</section>`;
}
V.B1 = () => `<div class="scr">${topbar('購買清單')}${ptabs('B1')}<div class="body"><div class="list">${B1ST.map(storeCard).join('')}</div></div>${tabbar(4)}</div>`;

// B2 確認取件（彈窗）
V.B2 = s => {
  const n = chosen(s).length;
  const rows = ready(s).map(id => { const o = ORD[id], on = !!(S.sel[s] && S.sel[s][id]);
    return `<div class="row"><button class="go" data-go="D11/${id}" aria-label="查看 ${o.n} 訂單詳情"></button>${img(o.img, 64)}<span class="row-n">${o.n}</span><span class="row-s">${o.spec}｜訂單末碼 ${id}</span><span class="d">${ic('clock', 'i14')}${o.due}</span>
    <button class="chk" role="checkbox" aria-checked="${on}" aria-label="${on ? '已找到' : '待尋找'}：${o.n}" data-a="tog" data-s="${s}" data-id="${id}"><i>${on ? ic('check', 'i14', 'stroke-width:3') : ''}</i></button></div>`; }).join('');
  return `${V.B1()}<div class="dim" data-a="cancelB2" aria-hidden="true"></div>
  <div class="sheet b2" role="dialog" aria-modal="true" aria-label="要取哪幾件？"><div class="h"><b>要取哪幾件？</b><span>${STORES[s].n}</span></div>${rows}
  <div class="btns"><button class="btn" data-a="gen" data-s="${s}" data-hint="請至少勾選 1 件"${n ? '' : ' aria-disabled="true"'}>產生統一條碼（${n} 件）</button><button class="btn gray" data-a="cancelB2">取消</button></div></div>`;
};

// C2 統一條碼
V.C2 = (s, k) => {
  const st = STORES[s], ids = idsOf(k), n = ids.length, isQR = !!S.qr[s], c = codeOf(s, ids);
  const card = `<button class="bc" data-a="qr" data-s="${s}" aria-label="${isQR ? '改回條碼' : '改用 QR Code'}"><span class="nm">${st.n}</span><span class="once">一次取 ${n} 件</span>
    ${isQR ? qr(c.code) : bars(c.seed)}<span class="code">${c.code}</span><span class="ln"></span>
    <span class="alt">${isQR ? `<span class="mini">${bars(c.seed, 52, 48)}</span>` : ic('qr', '', 'width:64px;height:64px;stroke-width:1.2')}<span><b>${isQR ? '改回條碼' : '改用 QR Code'}</b><span>驗證碼 末三碼 ${c.ver}</span></span></span></button>`;
  const inc = `<section class="inc"><div class="hr"><div class="l">這個條碼包含<b>共 ${n} 件</b></div><button data-a="regen" data-s="${s}" data-k="${k}">${ic('left', 'i18')}重新勾選</button></div>
    ${ids.map(id => `<div class="r">${img(ORD[id].img, 64)}<div><div class="row-n">${ORD[id].n}</div><div class="row-s">${ORD[id].spec}｜訂單末碼 ${id}</div></div></div>`).join('')}</section>`;
  return `<div class="scr">${topbar('統一條碼')}${ptabs('B1')}<div class="body"><div class="c2">${card}${inc}</div></div>
  <div class="botbar"><button class="btn" data-a="picked" data-s="${s}" data-k="${k}">已拿齊 ${n} 件</button></div>${tabbar(4)}</div>`;
};

// C4 單件取件條碼（已取件的訂單詳情按「重新顯示條碼」；每件各自一個條碼，只供店員重刷，不改取件狀態）
V.C4 = id => {
  const o = ORD[id], st = STORES[o.store], isQR = !!S.qr[id];
  return `<div class="scr">${topbar('取件條碼')}<div class="body"><div class="c2"><button class="bc" data-a="qr" data-s="${id}" aria-label="${isQR ? '改回條碼' : '改用 QR Code'}"><span class="nm">${st.n}</span><span class="once">只取這 1 件</span>
    ${isQR ? qr(o.code) : bars(id)}<span class="code">${o.code}</span><span class="ln"></span>
    <span class="alt">${isQR ? `<span class="mini">${bars(id, 52, 48)}</span>` : ic('qr', '', 'width:64px;height:64px;stroke-width:1.2')}<span><b>${isQR ? '改回條碼' : '改用 QR Code'}</b><span>驗證碼 末三碼 ${id.slice(1)}</span></span></span></button>
  <section class="inc"><div class="hr"><div class="l">這個條碼包含<b>共 1 件</b></div></div>
    <div class="r">${img(o.img, 64)}<div><div class="row-n">${o.n}</div><div class="row-s">${o.spec}｜訂單末碼 ${id}</div></div></div></section></div></div>${tabbar(4)}</div>`;
};

// C3 取件完成（返回鍵回購買清單，不回已失效的條碼）
V.C3 = (s, k) => {
  const ids = idsOf(k), n = ids.length, m = ids.filter(id => !reviewed(id)).length;
  return `<div class="scr white">${topbar('取件完成', false, 'toB1')}${ptabs('D7')}<div class="body"><div class="c3">
  <div class="okc">${ic('checkCircle', '', 'width:44px;height:44px')}</div><h2>取件完成</h2><div class="s">${n} 件已取，訂單已完成</div>
  <div class="col"><button class="btn out" data-a="undo" data-s="${s}">${ic('left', 'i18')}按錯了？回條碼</button>
  <div class="done">${ids.map(id => `<div class="r">${img(ORD[id].img, 46)}${ORD[id].n}${ic('check')}</div>`).join('')}</div>
  ${m ? `<div class="rev">${ic('star')}<b>評價這 ${m} 件商品</b><span>完成評價可得 ${m * 5} 蝦幣</span></div>
  <button class="btn" data-go="D10">去評價</button>` : ''}</div></div></div>${tabbar(4)}</div>`;
};

// C1 推播通知（鎖定畫面）
V.C1 = () => {
  const nt = (top, s, k, when, t1, t2) => `<button class="nt" style="top:${top}px" data-a="notif" data-s="${s}" data-read="${k}"><span class="lg">${ic('mall', 'i18')}</span><span class="an">蝦皮購物</span><span class="when">${when}</span><b>${t1}</b><span class="t2">${t2}</span></button>`;
  return `<div class="lock"><div class="date">12 月 1 日 星期二</div><div class="time">18:32</div>
  ${nt(300, 's711', 'n1', '現在', '3 件包裹已到 7-11 信義公司門市', '點開確認取件｜12/05 前取件')}
  ${nt(432, 'sfm', 'n2', '昨天', '1 件包裹已到 全家 永和住家門市', '點開確認取件｜12/06 前取件')}
  <button class="old" data-hint="原型只示範蝦皮通知"><b>LINE</b><div>媽媽：晚上回來吃飯嗎？</div></button><button class="unl" data-tab="A1">向上滑動以解鎖</button></div>`;
};

// D1 通知（物流／優惠／蝦皮更新；點過的未讀點消失）
const NOTI = [
  [['n1', 'data-a="notif" data-s="s711"', 'store', 1, '3 件包裹已到 7-11 信義公司門市', '點開確認取件', '12/01 18:32'],
   ['n2', 'data-a="notif" data-s="sfm"', 'store', 1, '1 件包裹已到 全家 永和住家門市', '點開確認取件', '11/30 14:20'],
   ['n3', 'data-go="D11/5307"', 'truck', 0, '1 件包裹運送中', '預計 12/03 到全家 永和住家門市', '12/01 09:10'],
   ['n4', 'data-go="D7"', 'checkCircle', 1, '訂單已完成', '訂單末碼 0864｜記得給評價領蝦幣', '11/28 20:05', 1],
   ['n5', 'data-go="D4"', 'building', 0, '常用門市已更新', '公司：7-11 信義公司門市', '11/25 12:40', 1]],
  [['p1', 'data-go="CP"', 'ticket', 0, '超商取貨免運券已入帳', '滿 $199 可用｜12/31 到期', '12/01 10:00'],
   ['p2', 'data-go="F1"', 'mall', 0, '商城品牌週 全館 9 折起', '活動到 12/07', '11/30 12:00'],
   ['p3', 'data-go="F2"', 'live', 0, '直播限定 保溫瓶 85 折', 'Mizu 官方旗艦 今晚 8 點', '11/29 19:30', 1]],
  [['u1', 'data-go="B1"', 'barcode', 1, '新功能：統一條碼一次取', '同一家店的包裹，只要掃一次', '11/20 09:00'],
   ['u2', 'data-go="D4"', 'pin', 0, '新功能：常用門市分公司與住家', '到店通知會標出是哪一家', '11/10 09:00', 1]],
];
V.D1 = () => {
  const c = ([k, a, ib, ok, t1, t2, t3, old]) => `<button class="nc" ${a} data-read="${k}"><span class="bb${ok ? ' ok' : ''}">${ic(ib)}</span><b>${t1}</b><span class="t2">${t2}</span><span class="t3">${t3}</span>${!old && !S.read[k] ? '<span class="dot" aria-label="未讀"></span>' : ''}</button>`;
  const seg = ['物流', '優惠', '蝦皮更新'];
  return `<div class="scr">${topbar('通知', true)}<div class="seg" role="tablist">${seg.map((t, i) => `<button role="tab" aria-selected="${S.nseg === i}" class="${S.nseg === i ? 'on' : ''}" data-a="nseg" data-i="${i}">${t}</button>`).join('')}<i style="--k:${S.nseg}"></i></div><div class="body"><div class="nlist">
  ${NOTI[S.nseg].map(c).join('')}
  </div></div>${tabbar(3)}</div>`;
};

// D2 我的
V.D2 = () => {
  const n = pickN();
  const it = (r, i, l, b) => `<button data-go="${r}">${ic(i)}${l}${b ? `<span class="badge">${b}</span>` : ''}</button>`;
  const cp = 5 + COUPONS.filter(c => !c.got && S.cpn[c.id]).length;
  return `<div class="scr"><div class="mehd">${sb()}<span class="av">${ic('user')}</span><b>Amber</b><span>蝦皮會員｜常用 7-11 取貨</span></div><div class="body"><div class="mebody">
  <section class="pur"><b>購買清單</b><button class="all" data-go="B1">查看全部 ›</button><div class="ics">${it('D5', 'wallet', '待付款')}${it('D6', 'package', '待出貨', S.orders.length ? PENDING.length + S.orders.length : '')}${it('D3', 'truck', '運送中', 3)}${it('B1', 'store', '可取貨', n || '')}${it('D10', 'star', '評價')}</div></section>
  <section class="menu"><button class="mr" data-go="D4">${ic('building')}<span class="l">常用門市</span><span class="v">公司與住家</span>${ic('right', 'i18 chev')}</button>
  <button class="mr" data-go="W">${ic('coins')}<span class="l">蝦幣</span><span class="v">${S.coins.toLocaleString('en-US')}</span>${ic('right', 'i18 chev')}</button>
  <button class="mr" data-go="CP">${ic('ticket')}<span class="l">優惠券</span><span class="v">${cp} 張可用</span>${ic('right', 'i18 chev')}</button>
  <button class="mr" data-go="CL">${ic('chat')}<span class="l">聊聊</span><span class="v">賣家與客服</span>${ic('right', 'i18 chev')}</button>
  <button class="mr" data-go="CART">${ic('cart')}<span class="l">購物車</span><span class="v">${cartN() ? cartN() + ' 件' : ''}</span>${ic('right', 'i18 chev')}</button></section>
  </div></div>${tabbar(4)}</div>`;
};

// D3、D5–D9 購買清單其他分頁（每筆訂單可點進詳情）
const group = (s, rows) => `<div class="sh">${ic('store')}${STORES[s].n}${tag(s)}</div>${rows}`;
const orow = (id, pill, ok) => { const o = ord(id);
  return `<button class="orow" data-go="D11/${id}"${o.etaLong && pill !== '已完成' ? ' style="min-height:92px"' : ''}>${img(o.img, 64)}<span class="tx"><span class="row-n">${o.n}</span><span class="row-s">${o.spec}｜訂單末碼 ${id}</span>${o.etaLong && pill !== '已完成' ? `<span class="eta">${o.etaLong}</span>` : ''}</span><span class="pill${ok ? ' ok' : ''}">${pill}</span></button>`; };
const byStore = (ids, f) => { const g = {}; ids.forEach(id => (g[ord(id).store] = g[ord(id).store] || []).push(id)); return Object.entries(g).map(([s, l]) => group(s, l.map(f).join(''))).join(''); };
const plist = (on, inner) => `<div class="scr">${topbar('購買清單')}${ptabs(on)}<div class="body">${inner}</div>${tabbar(4)}</div>`;
V.D3 = () => plist('D3', `<div class="olist">${B1ST.map(s => group(s, SHIP[s].map(id => orow(id, '運送中')).join(''))).join('')}</div>`);
const emptyList = t => `<div class="empty">${t}</div>`;
V.D5 = () => plist('D5', emptyList('目前沒有訂單'));
V.D6 = () => plist('D6', `<div class="olist">${byStore([...PENDING, ...S.orders.map(o => o.id)], id => orow(id, '待出貨'))}</div>`);
V.D7 = () => { const picked = B1ST.flatMap(s => (READY[s] || []).filter(id => !S.rem[id]));
  return plist('D7', `<div class="olist">${byStore([...picked, ...DONE], id => orow(id, '已完成', true))}</div>`); };
V.D8 = () => plist('D8', emptyList('目前沒有訂單'));
V.D9 = () => plist('D9', emptyList('目前沒有退貨/退款'));

// D4 常用門市（編輯標籤、新增常用門市）
V.D4 = () => {
  const c = s => { const t = tagOf(s), st = STORES[s];
    return `<div class="stc"><span class="bb">${ic(TAGIC[t] || 'store')}</span><span class="nm">${st.n}${tag(s)}</span><span class="ad">${st.near ? `${st.sub.split('｜')[0]}｜${st.near}` : `${st.addr.replace(/^(台北市|新北市)/, '')}｜${st.dist}`}</span><button class="ed" data-a="ov" data-k="fav" data-s="${s}" aria-label="編輯 ${st.n}">編輯</button></div>`; };
  return `<div class="scr">${topbar('常用門市')}<div class="body"><div class="stores"><b>公司與住家</b>${c('s711')}${c('sfm')}
  ${S.favs.length ? `<b>其他</b>${S.favs.map(c).join('')}` : ''}
  <button class="addst" data-go="E5/fav">${ic('plus')}新增常用門市（學校等）</button></div></div>${tabbar(4)}</div>`;
};

// D10 我的評價（待評價只列已取件的／已評價，可評分）
V.D10 = () => {
  const list = REVIEWS.map((r, i) => [r, i]).filter(([r, i]) => S.rtab ? S.rv[i] : !S.rv[i] && ['picked', 'done'].includes(ostate(r[2].slice(-4))));
  const stars = n => `<span class="rst" aria-label="${n} 顆星">${ic('star', '', 'width:14px;height:14px').repeat(n)}</span>`;
  const row = ([[n, im, sub], i]) => `<div class="rv">${img(im, 64)}<span class="row-n">${n}</span><span class="row-s">${sub}</span>${S.rtab ? `${stars(S.rv[i])}<span class="coin" style="left:240px">已得 5 蝦幣</span>` : `<button class="rb" style="line-height:41px" data-a="ov" data-k="rate" data-i="${i}">評價</button><span class="coin">可得 5 蝦幣</span>`}</div>`;
  return `<div class="scr">${topbar('我的評價')}<div class="subtabs" role="tablist">${['待評價', '已評價'].map((t, i) => `<button role="tab" aria-selected="${S.rtab === i}" class="${S.rtab === i ? 'on' : ''}" data-a="rtab" data-i="${i}">${t}</button>`).join('')}<i style="--k:${S.rtab}"></i></div><div class="body"><div class="rvl">
  ${list.length ? list.map(row).join('') : emp('star', S.rtab ? '還沒有評價' : '都評價完了', S.rtab ? '評價後會出現在這裡' : '取件完成的商品會出現在這裡')}
  </div></div>${tabbar(4)}</div>`;
};

// D11 訂單詳情（依狀態：可取貨、已取件、運送中、待出貨、已完成）
V.D11 = id => {
  const o = ord(id), st = STORES[o.store], s = ostate(id);
  const head = { ready: [o.detailDue, ''], picked: [reviewed(id) ? '訂單已完成｜已評價' : '訂單已完成｜記得給評價領蝦幣', ''], ship: [o.etaLong + '，到店後推播通知', ' ship'], pending: ['賣家準備出貨｜' + o.etaLong, ' ship'], done: [`訂單已完成｜${o.doneAt}`, ''] }[s];
  const step = { pending: 0, ship: 2, ready: 3, picked: 4, done: 4 }[s];
  const tl = ['已付款', '已出貨', '運送中', '到店可取', '已取件'].map((t, i) => `<li class="${i <= step ? 'on' : ''}${i === step ? ' now' : ''}"><i></i>${t}</li>`).join('');
  const bar = s === 'ready' ? `<div class="botbar"><button class="btn" data-a="openB2" data-s="${o.store}">產生統一條碼</button></div>`
    : (s === 'picked' || s === 'done') ? `<div class="botbar two">${s === 'picked' ? `<button class="btn" data-go="C4/${id}">重新顯示條碼</button>` : ''}<button class="btn out" data-go="D10">去評價</button></div>` : '';
  return `<div class="scr">${topbar('訂單詳情')}<div class="body"><div class="det">
  <div class="stt${head[1]}"><b>${ST_L[s]}</b><span>${head[0]}</span></div>
  <div class="card sto"><div class="l">取件門市</div><div class="n">${st.n}</div><div class="a">${st.addr}</div></div>
  <div class="card itm">${img(o.img, 64)}<div><div class="row-n">${o.n}</div><div class="row-s">${o.spec}｜訂單末碼 ${id}</div></div></div>
  <div class="card kv"><div><span>訂單末碼</span><span>${id}</span></div><div><span>付款方式</span><span>信用卡（已付款）</span></div><div><span>物流</span><span>超商取貨</span></div></div>
  <ol class="card tl" aria-label="物流進度">${tl}</ol>
  </div></div>${bar}${tabbar(4)}</div>`;
};

// Q 搜尋輸入（建議、紀錄、熱門；可找商品、訂單、門市）
let QV = '';
function qsug() {
  const q = QV.trim();
  if (!q) return `${S.hist.length ? `<div class="qh"><b>搜尋紀錄</b><button data-a="qclr">${ic('trash', 'i18')}清除</button></div><div class="qchips">${S.hist.map(h => `<button data-a="qkw" data-k="${esc(h)}">${ic('clock', 'i14')}${esc(h)}</button>`).join('')}</div>` : ''}
    <div class="qh"><b>熱門搜尋</b></div><div class="qchips">${HOT.map(h => `<button data-a="qkw" data-k="${h}">${h}</button>`).join('')}</div>
    <div class="qh"><b>快速前往</b></div><div class="sgl"><button class="sg" data-go="B1">${ic('store', 'i18')}<span>可取貨 ${pickN()} 件<small>購買清單</small></span></button><button class="sg" data-go="D3">${ic('truck', 'i18')}<span>運送中 3 件<small>購買清單</small></span></button></div>`;
  const names = [...new Set(findP(q).map(k => P[k].n))].slice(0, 4), os = findO(q).slice(0, 3), ss = findS(q);
  let h = `<div class="sgl"><button class="sg" data-a="qkw" data-k="${esc(q)}">${ic('search', 'i18')}<span>搜尋「${esc(q)}」</span></button>`;
  if (isPick(q)) h += `<button class="sg" data-go="B1">${ic('store', 'i18', 'color:var(--ok-600)')}<span>可取貨 ${pickN()} 件<small>去購買清單取件</small></span></button>`;
  h += names.map(n => `<button class="sg" data-a="qkw" data-k="${esc(n)}">${ic('search', 'i18')}<span>${esc(n)}</span></button>`).join('');
  h += ss.map(s => `<button class="sg" data-a="openStore" data-s="${s}">${ic('pin', 'i18')}<span>${STORES[s].n}<small>門市｜${ready(s).length ? `可取 ${ready(s).length} 件` : '尚未到店'}</small></span></button>`).join('');
  h += os.map(id => `<button class="sg" data-go="D11/${id}">${ic('package', 'i18')}<span>${ord(id).n}<small>我的訂單｜末碼 ${id}｜${ST_L[ostate(id)]}</small></span></button>`).join('');
  return h + '</div>';
}
V.Q = () => `<div class="scr"><header class="e1top">${sb()}<button class="back" data-a="back" aria-label="返回">${ic('left')}</button>
  <form class="search qf" data-form="q" role="search">${ic('search')}<input id="qin" type="search" enterkeyhint="search" placeholder="保溫瓶" value="${esc(QV)}" aria-label="搜尋商品、訂單或門市" autocomplete="off"></form>
  <button class="qgo" data-a="qsubmit">搜尋</button></header>
  <div class="body"><div class="qbody" id="qsug">${qsug()}</div></div>${tabbar(0)}</div>`;

// E1 搜尋結果（排序、篩選、訂單與門市捷徑、空結果）
let SORT = { k: 0, asc: true };
let FIL = { pr: 0, cat: 0 };
const PRS = [['全部', 0, 1e9], ['$300 以下', 0, 299], ['$300–$450', 300, 450], ['$450 以上', 451, 1e9]];
const CATS = ['全部', '保溫瓶', '杯子', '服飾', '3C 配件'];
V.E1 = (kw = '保溫瓶') => {
  let ks = findP(kw).filter(k => P[k].price >= PRS[FIL.pr][1] && P[k].price <= PRS[FIL.pr][2] && (!FIL.cat || P[k].cat === CATS[FIL.cat]));
  if (SORT.k === 1) ks = ks.reverse();
  if (SORT.k === 2) ks.sort((a, b) => P[b].soldN - P[a].soldN);
  if (SORT.k === 3) ks.sort((a, b) => SORT.asc ? P[a].price - P[b].price : P[b].price - P[a].price);
  const os = findO(kw), ss = findS(kw), nf = (FIL.pr ? 1 : 0) + (FIL.cat ? 1 : 0);
  const sorts = ['綜合', '最新', '熱銷', '價格'].map((t, i) => `<button class="${SORT.k === i ? 'on' : ''}" aria-pressed="${SORT.k === i}" data-a="sort" data-i="${i}">${t}${i === 3 && SORT.k === 3 ? (SORT.asc ? '↑' : '↓') : ''}</button>`).join('');
  let top = '';
  if (isPick(kw) || ss.length || os.length) {
    top = `<section class="rsec">${isPick(kw) ? `<button class="sg" data-go="B1">${ic('store', 'i18', 'color:var(--ok-600)')}<span>可取貨 ${pickN()} 件<small>去購買清單取件</small></span>${ic('right', 'i18')}</button>` : ''}
    ${ss.map(s => `<button class="sg" data-a="openStore" data-s="${s}">${ic('pin', 'i18')}<span>${STORES[s].n}<small>門市｜${ready(s).length ? `可取 ${ready(s).length} 件` : '尚未到店'}</small></span>${ic('right', 'i18')}</button>`).join('')}
    ${os.slice(0, 3).map(id => `<button class="sg" data-go="D11/${id}">${img(ord(id).img, 40)}<span>${ord(id).n}<small>我的訂單｜末碼 ${id}｜${ST_L[ostate(id)]}</small></span>${ic('right', 'i18')}</button>`).join('')}
    ${os.length > 3 ? `<span class="more">另有 ${os.length - 3} 筆訂單，可加上門市或末碼縮小範圍</span>` : ''}</section>`;
  }
  const body = ks.length ? `<div class="grid">${ks.map(k => pcard(k)).join('')}</div>`
    : top && !nf ? `<div class="none">沒有「${esc(kw)}」相關商品</div>`
    : emp('search', `找不到「${esc(kw)}」相關商品`, nf ? '試試清除篩選條件' : '換個關鍵字試試', nf ? `<button class="btn out sm" data-a="fclr">清除篩選</button>` : `<div class="qchips c">${HOT.slice(0, 4).map(h => `<button data-a="qkw" data-k="${h}">${h}</button>`).join('')}</div>`);
  return `<div class="scr"><header class="e1top">${sb()}<button class="back" data-a="back" aria-label="返回">${ic('left')}</button><button class="search" data-a="toQ" data-k="${esc(kw === ALLKW ? '' : kw)}" aria-label="修改搜尋：${esc(kw)}">${ic('search')}<span>${esc(kw)}</span></button><button class="cart" data-go="CART" aria-label="購物車">${ic('cart')}${bdg(cartN())}</button></header>
  <div class="sort">${sorts}<button class="flt${nf ? ' on' : ''}" data-a="ov" data-k="filter">${ic('filter', 'i18')}篩選${nf ? ` ${nf}` : ''}</button></div>
  <div class="body"><div class="gridpad">${top}${body}</div></div>${tabbar(0)}</div>`;
};

// E2 商品頁
V.E2 = p => { const x = P[p], liked = !!S.like[p];
  return `<div class="scr"><div class="body"><div class="e2img"><img src="${x.img}" alt="${x.n}"><button class="bk" data-a="back" aria-label="返回">${ic('left')}</button><button class="sh2" data-a="share" data-p="${p}" aria-label="分享">${ic('share', 'i18')}</button><span class="pg">1 / 5</span></div>
  <div class="pinfo"><span class="pr">${money(x.price)}</span><span class="free">免運</span><span class="tt">${x.full}</span><button class="hrtb${liked ? ' on' : ''}" data-a="like" data-p="${p}" aria-pressed="${liked}" aria-label="收藏">${ic('heart', 'hrt')}</button><span class="rt">${ic('star', '', 'width:12px;height:12px').repeat(5)}<span>4.9｜${x.sold}</span></span></div>
  <div class="ship">${ic('truck')}<span class="l">運送</span><span class="s">7-11 超商取貨</span><span class="e">預計 12/03 到店</span></div>
  <button class="specrow" data-go="E3/${p}"><span>規格</span><span>${x.spec}</span></button>
  <button class="shoprow" data-go="CH/${x.sh}">${ic('mall')}<span><b>${THREADS[x.sh].n}</b><small>聊聊問賣家</small></span>${ic('right', 'i18')}</button></div>
  <div class="buybar"><button class="sm" data-go="CH/${x.sh}">${ic('chat')}聊聊</button><button class="sm" data-go="E3/${p}/cart">${ic('cart')}購物車</button><button class="go" data-go="E3/${p}">直接購買</button></div>${tabbar(0)}</div>`;
};

// E3 選擇規格（彈窗；從「購物車」進來時主鈕為加入購物車）
V.E3 = (p, m) => { const x = P[p], b = buyOf(p);
  const chips = (arr, key, top) => `<div class="chips" style="top:${top}px">${arr.map((v, i) => `<button class="chip${b[key] === i ? ' on' : ''}" aria-pressed="${b[key] === i}" data-a="pickOpt" data-p="${p}" data-k="${key}" data-i="${i}">${v}</button>`).join('')}</div>`;
  return `<div class="e3">${V.E2(p)}<div class="dim" data-a="back" aria-hidden="true"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="選擇規格">
  <img class="pimg" src="${x.img}" alt=""><span class="pr">${money(unit(p))}</span><span class="stk">庫存 238 件</span><button class="cls" data-a="back" aria-label="關閉">${ic('x')}</button>
  <span class="lb" style="top:100px">顏色</span>${chips(x.colors, 'c', 130)}
  <span class="lb" style="top:186px">${x.capL}</span>${chips(x.caps.map(([v, add]) => add ? `${v} +$${add}` : v), 'k', 216)}
  <span class="lb" style="top:274px">數量</span><div class="qty"><button data-a="qty" data-p="${p}" data-d="-1" aria-label="減少"${b.q <= 1 ? ' aria-disabled="true"' : ''}>${ic('minus', 'i18')}</button><span aria-live="polite">${b.q}</span><button data-a="qty" data-p="${p}" data-d="1" aria-label="增加"${b.q >= 9 ? ' aria-disabled="true" data-hint="每筆最多 9 件"' : ''}>${ic('plus', 'i18')}</button></div>
  ${m === 'cart' ? `<button class="btn buy" data-a="addCart" data-p="${p}">加入購物車</button>` : `<button class="btn buy" data-go="E4/${p}">直接購買</button>`}</div></div>`;
};

// E4 結帳（單一商品或購物車）
const coItems = a => a === 'cart' ? S.cart : [{ p: a, ...buyOf(a) }];
V.E4 = a => { const L = coItems(a), st = STORES[S.store], total = L.reduce((t, c) => t + unitOf(c.p, c.k) * c.q, 0);
  return `<div class="scr">${topbar('結帳')}<div class="body"><div class="co">
  <button class="card st" data-go="E5/${a}">${ic('pin', 'pn')}<span class="l">取件門市</span><span class="n">${st.n}</span><span class="a">${st.addr}</span>${ic('right', 'ch')}</button>
  ${L.map(c => { const x = P[c.p]; return `<div class="card it">${img(x.img, 80)}<span class="n">${x.n}</span><span class="s">${x.colors[c.c]}｜${x.caps[c.k][0]}</span><span class="p">${money(unitOf(c.p, c.k))}</span><span class="q">x${c.q}</span></div>`; }).join('')}
  <div class="card pay"><div><span>運費</span><span style="color:var(--ok-600)">$60 → 免運</span></div><div><span>付款方式</span><span>信用卡</span></div><div><span>預計到店</span><span>12/03（四）</span></div><div><span>蝦幣</span><span style="color:var(--n600)">可折 $12</span></div></div>
  </div></div><div class="cobar"><span class="l">總付款金額</span><span class="p">${money(total)}</span><button class="btn" data-a="order" data-p="${a}">下訂單</button></div>${tabbar(0)}</div>`;
};

// E5 選擇取件門市（可搜尋門市名稱或地址；fav＝新增常用門市）
let SV = '';
function slist(a) {
  const fav = a === 'fav', favs = ['s711', 'sfm', ...S.favs];
  const act = s => fav ? `data-a="addFav" data-s="${s}"` : `data-a="setStore" data-s="${s}"`;
  const nb = s => `<button class="nb${!fav && S.store === s ? ' on' : ''}" ${act(s)}${fav ? '' : ` aria-pressed="${S.store === s}"`}><span class="nn">${STORES[s].n}<small>${STORES[s].addr}</small></span><span>${STORES[s].dist || STORES[s].sub.split('｜')[1]}</span></button>`;
  const q = SV.trim();
  if (q) { const r = Object.keys(STORES).filter(s => hit(STORES[s].n + STORES[s].addr, q) && !(fav && favs.includes(s)));
    return `<h3>搜尋結果</h3>${r.length ? r.map(nb).join('') : `<div class="none">找不到「${esc(q)}」，試試門市名稱或路名</div>`}`; }
  if (fav) return `<h3>附近門市</h3>${Object.keys(STORES).filter(s => !favs.includes(s)).map(nb).join('')}`;
  const fv = s => `<button class="fav${S.store === s ? ' on' : ''}" ${act(s)} aria-pressed="${S.store === s}"><b>${STORES[s].n}</b><span>${STORES[s].sub || STORES[s].addr.replace(/^(台北市|新北市)/, '') + '｜' + STORES[s].dist}</span><i class="radio"></i></button>`;
  return `<h3>常用門市</h3>${favs.map(fv).join('')}<h3>附近門市</h3>${NEARBY.filter(s => !favs.includes(s)).map(nb).join('')}`;
}
V.E5 = a => `<div class="scr">${topbar(a === 'fav' ? '新增常用門市' : '選擇取件門市')}<div class="body"><div class="e5"><label class="srch">${ic('search')}<input id="sin" type="search" enterkeyhint="search" placeholder="搜尋門市名稱或地址" value="${esc(SV)}" autocomplete="off" data-mode="${a}"></label>
  <div id="slist">${slist(a)}</div></div></div>${tabbar(a === 'fav' ? 4 : 0)}</div>`;

// E6 訂單成立
V.E6 = () => `<div class="scr white">${sb(true)}<div class="e6"><div class="okc">${ic('checkCircle', '', 'width:64px;height:64px')}</div><h2>訂單成立</h2>
  <div class="sum"><div style="top:14px;font-size:16px;font-weight:700;line-height:22px">${ic('store', '', 'color:var(--ok-600)')}${STORES[S.store].n}</div>
  <div style="top:60px;font-size:15px;line-height:21px">${ic('truck', '', 'color:var(--n600)')}預計 12/03（四）到店</div>
  <div style="top:102px;font-size:13px;font-weight:500;line-height:18px;color:var(--n600)">${ic('bell')}到店後推播通知</div></div>
  <button class="btn" style="top:560px" data-a="toD6">查看訂單</button><button class="btn out" style="top:628px" data-tab="A1">回首頁</button></div>${tabbar(0)}</div>`;

// F1 商城（分類可切換）
let MCAT = 0;
const MC = [['全部'], ['居家生活', '保溫瓶', '杯子'], ['服飾', '服飾'], ['3C 配件', '3C 配件'], ['美妝']];
V.F1 = () => { const ks = MCAT ? [...MALL_GRID, 'case'].filter(k => MC[MCAT].slice(1).includes(P[k].cat)) : MALL_GRID;
  return `<div class="scr"><header class="fhd">${sb()}<button class="search" data-a="toQ" data-k="">${ic('search')}<span>搜尋商城</span></button><b>蝦皮商城</b></header><div class="body f1"><div class="gridpad">
  <button class="banner" data-go="E2/v750"><b>品牌週</b><span class="t">全館 9 折起｜滿 $499 免運</span><span class="d">活動到 12/07</span><img src="img/cup2.jpg" alt=""></button>
  <div class="chiprow">${MC.map(([t], i) => `<button class="${MCAT === i ? 'on' : ''}" aria-pressed="${MCAT === i}" data-a="mcat" data-i="${i}">${t}</button>`).join('')}</div>
  <h3>${MCAT ? MC[MCAT][0] : '品牌旗艦'}</h3>${ks.length ? `<div class="grid">${ks.map(k => pcard(k, true)).join('')}</div>` : emp('mall', '這個分類還沒有商品', '品牌陸續上架中')}</div></div>${tabbar(1)}</div>`; };

// F2 直播（分頁可切換）
let LTAB = 0;
const LT = [['推薦', () => true], ['追蹤中', l => l.shop === 'Mizu 官方旗艦'], ['服飾', l => P[l.p].cat === '服飾'], ['居家', l => P[l.p].cat !== '服飾']];
V.F2 = () => { const ls = LIVES.filter(LT[LTAB][1]);
  return `<div class="scr"><header class="fhd">${sb()}<button class="search" data-a="toQ" data-k="">${ic('search')}<span>搜尋直播</span></button><b>直播</b></header>
  <div class="ltabs" role="tablist">${LT.map(([t], i) => `<button role="tab" aria-selected="${LTAB === i}" class="${LTAB === i ? 'on' : ''}" data-a="ltab" data-i="${i}">${t}</button>`).join('')}<i style="--k:${LTAB}"></i></div><div class="body"><div class="lgrid">
  ${ls.map(l => `<button class="lc" data-go="E2/${l.p}"><img src="${l.img}" alt="" loading="lazy"><span class="lv"><i></i>LIVE</span><span class="vw">${l.views}</span><span class="t">${l.t}</span><span class="s">${l.shop}</span></button>`).join('')}
  </div></div>${tabbar(2)}</div>`; };

// CART 購物車
V.CART = () => { const L = S.cart, total = L.reduce((t, c) => t + unitOf(c.p, c.k) * c.q, 0);
  const row = (c, i) => { const x = P[c.p]; return `<div class="ctr"><button class="go" data-go="E2/${c.p}" aria-label="查看 ${x.n}"></button>${img(x.img, 72)}<span class="row-n">${x.n}</span><span class="row-s">${x.colors[c.c]}｜${x.caps[c.k][0]}</span><span class="p">${money(unitOf(c.p, c.k))}</span>
    <div class="qty"><button data-a="cq" data-i="${i}" data-d="-1" aria-label="減少"${c.q <= 1 ? ' aria-disabled="true"' : ''}>${ic('minus', 'i18')}</button><span aria-live="polite">${c.q}</span><button data-a="cq" data-i="${i}" data-d="1" aria-label="增加"${c.q >= 9 ? ' aria-disabled="true" data-hint="每筆最多 9 件"' : ''}>${ic('plus', 'i18')}</button></div>
    <button class="rm" data-a="crm" data-i="${i}" aria-label="移除 ${x.n}">${ic('trash', 'i18')}</button></div>`; };
  return `<div class="scr">${topbar('購物車')}<div class="body"><div class="cartl">${L.length ? L.map(row).join('') : emp('cart', '購物車是空的', '逛逛每日新發現', `<button class="btn out sm" data-go="E1/${ALLKW}">去逛逛</button>`)}</div></div>
  ${L.length ? `<div class="cobar"><span class="l">總計 ${cartN()} 件</span><span class="p">${money(total)}</span><button class="btn" data-go="E4/cart">去結帳</button></div>` : ''}${tabbar(0)}</div>`; };

// CL 聊聊列表、CH 對話
const msgsOf = id => [...THREADS[id].msgs.map(t => [0, t]), ...(S.chat[id] || [])];
V.CL = () => `<div class="scr">${topbar('聊聊')}<div class="body"><div class="thl">${Object.entries(THREADS).map(([id, t]) => { const m = msgsOf(id), last = m[m.length - 1];
  return `<button class="th" data-go="CH/${id}"><span class="av2">${ic(id === 'cs' ? 'user' : 'mall')}</span><b>${t.n}</b><span class="t2">${last[0] ? '你：' : ''}${esc(last[1])}</span><span class="t3">${S.chat[id] ? '剛剛' : t.t}</span></button>`; }).join('')}</div></div>${tabbar(4)}</div>`;
V.CH = id => `<div class="scr">${topbar(THREADS[id].n)}<div class="body"><div class="msgs">${msgsOf(id).map(([me, t]) => `<div class="m${me ? ' me' : ''}">${esc(t)}</div>`).join('')}</div></div>
  <div class="chatq">${QUICK_ASK.map(t => `<button data-a="csend" data-id="${id}" data-t="${t}">${t}</button>`).join('')}</div>
  <form class="chatin" data-form="chat" data-id="${id}"><input id="cin" placeholder="輸入訊息" aria-label="輸入訊息" autocomplete="off" enterkeyhint="send"><button aria-label="送出">${ic('send')}</button></form></div>`;

// W 我的錢包（蝦幣餘額與紀錄）
V.W = () => `<div class="scr">${topbar('我的錢包')}<div class="body"><div class="wal">
  <div class="card wc"><span class="l">${ic('coins', 'i18')}蝦幣</span><b>${S.coins.toLocaleString('en-US')}</b><span class="s">結帳時可折抵，評價商品每件得 5 蝦幣</span></div>
  <div class="card wc"><span class="l">${ic('wallet', 'i18')}蝦皮錢包</span><b>$0</b><span class="s">退款會退回這裡</span></div>
  <h3>蝦幣紀錄</h3><div class="card kv">${[...S.coinLog, ...COINLOG].map(([t, v]) => `<div><span>${esc(t)}</span><span class="${v[0] === '+' ? 'up' : ''}">${v}</span></div>`).join('')}</div>
  </div></div>${tabbar(4)}</div>`;

// CP 優惠券（可領取、去使用）
V.CP = () => `<div class="scr">${topbar('優惠券')}<div class="body"><div class="cpl">${COUPONS.map(c => { const got = c.got || S.cpn[c.id];
  return `<div class="cpn"><span class="v">${c.v}</span><span class="tx"><b>${c.t}</b><span>${c.d}</span><span>${c.exp}</span></span>${got ? `<button class="btn out sm" data-go="${c.to}">去使用</button>` : `<button class="btn sm" data-a="claim" data-id="${c.id}">領取</button>`}</div>`; }).join('')}</div></div>${tabbar(4)}</div>`;

/* ========== 疊加彈窗（篩選、評價、編輯常用門市） ========== */
let OV = null;
const OVS = {
  filter: () => `<div class="dim" data-a="ovClose" aria-hidden="true"></div><div class="sheet ovs" role="dialog" aria-modal="true" aria-label="篩選">
    <div class="oh"><b>篩選</b><button class="cls" data-a="ovClose" aria-label="關閉">${ic('x')}</button></div>
    <span class="lb">價格</span><div class="chips2">${PRS.map(([t], i) => `<button class="chip${FIL.pr === i ? ' on' : ''}" aria-pressed="${FIL.pr === i}" data-a="fil" data-f="pr" data-i="${i}">${t}</button>`).join('')}</div>
    <span class="lb">分類</span><div class="chips2">${CATS.map((t, i) => `<button class="chip${FIL.cat === i ? ' on' : ''}" aria-pressed="${FIL.cat === i}" data-a="fil" data-f="cat" data-i="${i}">${t}</button>`).join('')}</div>
    <div class="row2"><button class="btn gray" data-a="fclr">重設</button><button class="btn" data-a="ovClose">看結果</button></div></div>`,
  rate: o => { const [n, im] = REVIEWS[o.i];
    return `<div class="dim" data-a="ovClose" aria-hidden="true"></div><div class="sheet ovs" role="dialog" aria-modal="true" aria-label="評價商品">
    <div class="oh"><b>評價商品</b><button class="cls" data-a="ovClose" aria-label="關閉">${ic('x')}</button></div>
    <div class="rp">${img(im, 56)}<span class="row-n">${n}</span></div>
    <div class="stars" role="radiogroup" aria-label="星等">${[1, 2, 3, 4, 5].map(k => `<button role="radio" aria-checked="${o.st === k}" aria-label="${k} 顆星" class="${k <= o.st ? 'on' : ''}" data-a="star" data-n="${k}">${ic('star')}</button>`).join('')}</div>
    <div class="chips2 c">${['品質很好', '跟描述一樣', '物流很快', '包裝完整'].map(t => `<button class="chip${o.tg[t] ? ' on' : ''}" aria-pressed="${!!o.tg[t]}" data-a="rtag" data-t="${t}">${t}</button>`).join('')}</div>
    <div class="row2 one"><button class="btn" data-a="rateGo">送出評價（得 5 蝦幣）</button></div></div>`; },
  fav: o => { const st = STORES[o.s], extra = S.favs.includes(o.s);
    return `<div class="dim" data-a="ovClose" aria-hidden="true"></div><div class="sheet ovs" role="dialog" aria-modal="true" aria-label="編輯常用門市">
    <div class="oh"><b>編輯常用門市</b><button class="cls" data-a="ovClose" aria-label="關閉">${ic('x')}</button></div>
    <div class="rp col"><span class="row-n">${st.n}</span><span class="row-s">${st.addr}</span></div>
    <span class="lb">標籤（到店通知會顯示）</span><div class="chips2">${['公司', '住家', '學校'].map(t => `<button class="chip${tagOf(o.s) === t ? ' on' : ''}" aria-pressed="${tagOf(o.s) === t}" data-a="setTag" data-s="${o.s}" data-t="${t}">${ic(TAGIC[t], 'i14')} ${t}</button>`).join('')}</div>
    <div class="row2${extra ? '' : ' one'}">${extra ? `<button class="btn gray" data-a="rmFav" data-s="${o.s}">移除</button>` : ''}<button class="btn" data-a="ovClose">完成</button></div></div>`; },
};

/* ========== 路由 ========== */
const valid = r => { const [n, a, b] = r.split('/'); if (!V[n]) return false;
  if (n === 'B2') return !!READY[a];
  if (n === 'C2' || n === 'C3') return !!READY[a] && idsOf(b).length > 0 && idsOf(b).every(id => READY[a].includes(id));
  if (n === 'C4') return !!(ORD[a] && ORD[a].code && !S.rem[a]);
  if (n === 'D11') return !!(a && ord(a));
  if (n === 'E1') return true;
  if (n === 'E3') return !!P[a] && (!b || b === 'cart');
  if (n === 'E4') return a === 'cart' ? S.cart.length > 0 : !!P[a];
  if (n === 'E5') return a === 'fav' || a === 'cart' || !!P[a];
  if (n === 'E6') return a === 'cart' || !!P[a];
  if (n === 'CH') return !!THREADS[a];
  if (n === 'E2') return !!P[a];
  return !a; };
const start = decodeURIComponent(location.hash.slice(1));
let stack = [valid(start) && !/^(B2|C2|C3)/.test(start) ? start : 'A1'];
let lastRoute = '', scrollTo_ = null;
// 每筆瀏覽器紀錄都記位置，返回、前進時才知道往哪走、走幾步
let pos = (history.state && history.state.i) || 0, then = null;
const put = r => { stack[stack.length - 1] = r; history.replaceState({ i: pos }, '', '#' + r); };
const push = r => history.pushState({ i: ++pos }, '', '#' + r);
put(stack[0]);
const top = () => stack[stack.length - 1];
function render() {
  let r = top();
  if (!valid(r)) put(r = 'A1');
  // 沒有東西可顯示就回購買清單（例如在取件完成頁按瀏覽器返回，或復原後再按前進）
  const [pg, ps, pk] = r.split('/');
  if ((pg === 'B2' && !ready(ps).length) || (pg === 'C2' && !idsOf(pk).every(id => S.rem[id])) || (pg === 'C3' && lastOf(ps).join('-') !== pk)) put(r = 'B1');
  const [n, a, b] = r.split('/');
  const keep = r === lastRoute ? [...app.querySelectorAll('.body')].map(x => x.scrollTop) : [];
  app.innerHTML = V[n](a, b) + (OV ? OVS[OV.k](OV) : '');
  app.querySelectorAll('.body').forEach((x, i) => { x.scrollTop = keep[i] || 0; });
  const on = app.querySelector('.ptabs .on'); if (on) { const pt = on.closest('.ptabs'); pt.scrollLeft = [...on.parentNode.children].indexOf(on) >= 4 ? pt.scrollWidth : 0; }
  if (scrollTo_) { const el = app.querySelector(`[data-sid="${scrollTo_}"]`); if (el) el.scrollIntoView({ block: 'start' }); scrollTo_ = null; }
  if (n === 'CH') { const bd = app.querySelector('.body'); bd.scrollTop = bd.scrollHeight; }
  if (r !== lastRoute) {
    if (n === 'Q') { const i = app.querySelector('#qin'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }
    else { const f = app.querySelector('[role="dialog"]') || app.querySelector('h1'); if (f) { f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); } }
  } else if (OV) { const f = app.querySelector('.ovs'); if (f && !f.contains(document.activeElement)) { f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); } }
  lastRoute = r; save();
}
function go(r) { OV = null; stack.push(r); push(r); render(); }
function rep(r) { OV = null; put(r); render(); }
function tab(r) { OV = null; stack = [r]; push(r); render(); }
function back() { OV = null; if (stack.length > 1) history.back(); else rep('A1'); }
// 流程走完後換到 a → b：先退回這趟的起點再換，按返回才不會又回到完成頁
function restart(a, b) { if (then) return; OV = null; const f = () => { put(a); go(b); };
  if (stack.length > 1) { then = f; history.go(1 - stack.length); } else f(); }
// 返回／前進／手動改網址：依紀錄位置對齊堆疊
addEventListener('popstate', () => { OV = null; const h = decodeURIComponent(location.hash.slice(1)), r = valid(h) ? h : 'A1';
  const i = history.state && history.state.i >= 0 ? history.state.i : pos + 1, d = i - pos; pos = i;
  if (d === 1) stack.push(r); else if (d < 0 && -d < stack.length) stack = stack.slice(0, d); else if (d) stack = [r];
  put(r);
  if (then) { const f = then; then = null; return f(); }
  render(); });

/* ========== 動作（對應 Figma 原型的 reactions，加上網頁補做的） ========== */
function openB2(s) {
  if (!ready(s).length) { toast(`${STORES[s].n}的包裹都取完了`); return go('B1'); }
  S.sel[s] = {}; ready(s).forEach(id => { S.sel[s][id] = true; });
  go('B2/' + s);
}
function doSearch(k) {
  k = String(k).replace(/\//g, ' ').trim() || '保溫瓶';
  S.hist = [k, ...S.hist.filter(h => h !== k)].slice(0, 8);
  SORT = { k: 0, asc: true }; FIL = { pr: 0, cat: 0 }; QV = k;
  go('E1/' + k);
}
const reply = t => /到店|多久|什麼時候/.test(t) ? '預計 12/03 到店，到店後會推播通知您喔！' : /門市|改/.test(t) ? '還沒出貨前可以改取件門市，出貨後就不能改了。' : /一次|多件|條碼/.test(t) ? '同一家門市的包裹可以產生統一條碼，一次掃完。' : '收到，我們會盡快回覆您！';
function sendMsg(id, t) {
  t = t.trim(); if (!t) return;
  (S.chat[id] = S.chat[id] || []).push([1, t]); render();
  setTimeout(() => { S.chat[id].push([0, reply(t)]); if (top() === 'CH/' + id) render(); else save(); }, 700);
}
const A = {
  back,
  toB1: () => restart('A1', 'B1'),
  fold: d => { S.open[d.s] = !S.open[d.s]; render(); },
  openB2: d => openB2(d.s),
  notif: d => openB2(d.s),
  openStore: d => { S.open[d.s] = true; scrollTo_ = d.s; go('B1'); },
  tog: d => { const m = S.sel[d.s] || (S.sel[d.s] = {}); m[d.id] = !m[d.id]; render(); },
  gen: d => { const ids = chosen(d.s); if (ids.length) go(`C2/${d.s}/${ids.join('-')}`); },
  cancelB2: () => stack[stack.length - 2] === 'B1' ? back() : rep('B1'),
  // 回到勾選，勾的是條碼上那幾件
  regen: d => { S.sel[d.s] = {}; idsOf(d.k).forEach(id => { S.sel[d.s][id] = true; }); if (stack[stack.length - 2] === 'B2/' + d.s) back(); else rep('B2/' + d.s); },
  qr: d => { S.qr[d.s] = !S.qr[d.s]; render(); },
  picked: d => { const ids = S.last[d.s] = idsOf(d.k); ids.forEach(id => { S.rem[id] = false; }); go(`C3/${d.s}/${d.k}`); },
  // 只還原這家門市最近取走的一批，並回到那一批的條碼
  undo: d => { const ids = lastOf(d.s), c2 = `C2/${d.s}/${ids.join('-')}`; S.sel[d.s] = {}; ids.forEach(id => { S.rem[id] = S.sel[d.s][id] = true; }); delete S.last[d.s];
    if (stack[stack.length - 2] === c2) back(); else rep(c2); },
  pickOpt: d => { buyOf(d.p)[d.k] = +d.i; render(); },
  qty: d => { const b = buyOf(d.p); b.q = Math.max(1, Math.min(9, b.q + +d.d)); render(); },
  setStore: d => { S.store = d.s; SV = ''; back(); },
  // 搜尋
  toQ: d => { QV = d.k || ''; go('Q'); },
  qkw: d => doSearch(d.k),
  qsubmit: () => doSearch(app.querySelector('#qin').value),
  qclr: () => { S.hist = []; render(); },
  sort: d => { const i = +d.i; SORT = i === 3 && SORT.k === 3 ? { k: 3, asc: !SORT.asc } : { k: i, asc: true }; render(); },
  fil: d => { FIL[d.f] = +d.i; render(); },
  fclr: () => { FIL = { pr: 0, cat: 0 }; render(); },
  // 彈窗
  ov: d => { OV = d.k === 'rate' ? { k: 'rate', i: +d.i, st: 5, tg: {} } : { k: d.k, s: d.s }; render(); },
  ovClose: () => { OV = null; render(); },
  star: d => { OV.st = +d.n; render(); },
  rtag: d => { OV.tg[d.t] = !OV.tg[d.t]; render(); },
  rateGo: () => { const i = OV.i; S.rv[i] = OV.st; S.coins += 5; S.coinLog.unshift([`12/08 評價 ${REVIEWS[i][0]}`, '+5']); OV = null; render(); toast('已送出評價，獲得 5 蝦幣'); },
  rtab: d => { S.rtab = +d.i; render(); },
  setTag: d => { for (const s of Object.keys(STORES)) if (s !== d.s && tagOf(s) === d.t) S.tags[s] = ''; S.tags[d.s] = d.t; render(); },
  rmFav: d => { S.favs = S.favs.filter(s => s !== d.s); delete S.tags[d.s]; OV = null; render(); toast('已移除常用門市'); },
  addFav: d => { S.favs.push(d.s); if (!Object.keys(STORES).some(s => tagOf(s) === '學校')) S.tags[d.s] = '學校'; SV = ''; back(); toast(`已加入常用門市：${STORES[d.s].n}`); },
  // 通知、商城、直播
  nseg: d => { S.nseg = +d.i; render(); },
  mcat: d => { MCAT = +d.i; render(); },
  ltab: d => { LTAB = +d.i; render(); },
  // 商品、購物車、結帳
  like: d => { S.like[d.p] = !S.like[d.p]; render(); toast(S.like[d.p] ? '已加入收藏' : '已取消收藏'); },
  share: d => { const u = location.href.split('#')[0] + '#E2/' + d.p; try { navigator.clipboard.writeText(u).then(() => toast('已複製商品連結'), () => toast('已複製商品連結')); } catch (e) { toast('已複製商品連結'); } },
  addCart: d => { const b = buyOf(d.p), f = S.cart.find(c => c.p === d.p && c.c === b.c && c.k === b.k);
    if (f) f.q = Math.min(9, f.q + b.q); else S.cart.push({ p: d.p, c: b.c, k: b.k, q: b.q });
    back(); toast(`已加入購物車（共 ${cartN()} 件）`); },
  cq: d => { const c = S.cart[+d.i]; c.q = Math.max(1, Math.min(9, c.q + +d.d)); render(); },
  crm: d => { S.cart.splice(+d.i, 1); render(); toast('已從購物車移除'); },
  order: d => { coItems(d.p).forEach(c => { const x = P[c.p]; S.orders.push({ id: String(6121 + S.orders.length), store: S.store, n: x.n, img: x.img, spec: x.colors[c.c] + (x.caps.length > 1 ? ' ' + x.caps[c.k][0] : ''), st: 'pending', etaLong: '預計 12/03（四）到店' }); });
    if (d.p === 'cart') S.cart = []; go('E6/' + d.p); },
  toD6: () => restart('D2', 'D6'),
  // 聊聊、優惠券
  csend: d => sendMsg(d.id, d.t),
  claim: d => { S.cpn[d.id] = true; render(); toast('已領取，結帳時自動套用'); },
};
app.addEventListener('click', e => {
  const t = e.target.closest('[data-a],[data-go],[data-tab],[data-rep],[data-hint]');
  if (!t || !app.contains(t)) return;
  if (t.dataset.read) S.read[t.dataset.read] = 1;
  if (t.getAttribute('aria-disabled') === 'true') { if (t.dataset.hint) toast(t.dataset.hint); return; }
  if (t.dataset.a) return A[t.dataset.a](t.dataset);
  if (t.dataset.go) return go(t.dataset.go);
  if (t.dataset.tab) return tab(t.dataset.tab);
  if (t.dataset.rep) return rep(t.dataset.rep);
  if (t.dataset.hint) toast(t.dataset.hint);
});
app.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target;
  if (f.dataset.form === 'q') doSearch(f.querySelector('input').value);
  if (f.dataset.form === 'chat') { const i = f.querySelector('input'); sendMsg(f.dataset.id, i.value); const n = app.querySelector('#cin'); if (n) n.focus(); }
});
app.addEventListener('input', e => {
  if (e.target.id === 'qin') { QV = e.target.value; app.querySelector('#qsug').innerHTML = qsug(); }
  if (e.target.id === 'sin') { SV = e.target.value; app.querySelector('#slist').innerHTML = slist(e.target.dataset.mode); }
});
// 鎖定畫面：向上滑動解鎖
let ty = null;
app.addEventListener('touchstart', e => { ty = app.querySelector('.lock') ? e.touches[0].clientY : null; }, { passive: true });
app.addEventListener('touchend', e => { if (ty !== null && ty - e.changedTouches[0].clientY > 80 && !e.target.closest('.nt')) tab('A1'); ty = null; });
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (OV) { e.preventDefault(); OV = null; return render(); }
  if (app.querySelector('[role="dialog"]')) { e.preventDefault(); /B2/.test(top()) ? A.cancelB2() : back(); }
});

/* ========== 桌機側欄：Figma 流程入口＋網頁加做的搜尋 ========== */
const FLOWS = [['A1', '取件主流程', '首頁 → 購買清單 → 統一條碼 → 取件完成'], ['C1', '推播入口', '鎖定畫面點到店通知，直接確認取件'], ['D2', '我的與購買清單', '我的、各分頁、通知、常用門市'], ['Q', '搜尋', '找商品、自己的訂單或取件門市'], ['E1', '下單流程（搜尋）', '搜尋 → 商品頁 → 規格 → 結帳']];
document.getElementById('flows').innerHTML = FLOWS.map(([r, b, s]) => `<button class="flow" data-flow="${r}"><b>${b}</b><span>${s}</span></button>`).join('');
document.getElementById('panel').addEventListener('click', e => {
  const f = e.target.closest('[data-flow]'); if (f) { if (f.dataset.flow === 'Q') QV = ''; tab(f.dataset.flow); if (innerWidth <= 760) scrollTo({ top: 0, behavior: 'smooth' }); return; }
  if (e.target.closest('#reset')) { S = fresh(); SORT = { k: 0, asc: true }; FIL = { pr: 0, cat: 0 }; QV = SV = ''; MCAT = LTAB = 0; tab('A1'); toast('已重設'); }
});
function fit() { const ph = document.querySelector('.phone'); ph.style.zoom = innerWidth > 760 ? Math.min(1, (innerHeight - 32) / 820) : ''; }
addEventListener('resize', fit); fit();
render();
