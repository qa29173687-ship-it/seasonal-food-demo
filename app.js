/* 當季不踩雷 DEMO — 比價、挑新鮮、保存、料理 */
(() => {
  const DATA = window.DEMO_DATA;
  const NTPC = window.NTPC_SNAP || { items: {} };
  const MOA = (window.PRICE_SNAP && window.PRICE_SNAP.items) || {};
  const CAT_LABEL = { 蔬: "蔬菜", 果: "水果", 海: "海鮮", 肉: "肉蛋" };
  const WEEK = "日一二三四五六";
  const LS_KEY = "seasonal-food-demo:v2";
  const JIN_TO_KG = NTPC.jinToKg || 0.6;
  const THRESH = NTPC.threshold || 0.15;
  const TABS = [
    { id: "market", label: "買菜", icon: "bag" },
    { id: "dishes", label: "當季料理", icon: "utensils" },
    { id: "list", label: "清單", icon: "list" }
  ];

  const ICONS = {
    bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    basket: '<path d="m15 11-1 9"/><path d="m19 11-4-7"/><path d="M2 11h20"/><path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4"/><path d="M4.5 15.5h15"/><path d="m5 11 4-7"/><path d="m9 11 1 9"/>',
    pot: '<path d="M2 12h20"/><path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/><path d="m4 8 16-4"/><path d="m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8"/>',
    list: '<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    leaf: '<path d="M11 20a10 10 0 0010-10 25.9 25.9 0 00-1.04-7.281 1 1 0 00-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0011 20"/><path d="M2 21a5 5 0 012.911-4.544C7.613 15.212 8.351 15.24 11 13"/>',
    apple: '<path d="M12 6.528V3a1 1 0 0 1 1-1h0"/><path d="M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21"/>',
    fish: '<path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z"/><path d="M18 12v.5"/><path d="M2 12c2.2 2 4.2 2 4.5 0C6 10 4 10 2 12Z"/>',
    beef: '<path d="M16.4 13.7A6.5 6.5 0 1 0 6.28 6.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3"/><path d="m18.5 6 1.754 3.5a6.48 6.48 0 0 1-1.854 8.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5"/><circle cx="12.5" cy="8.5" r="2.5"/>'
  };
  function icon(name, size) {
    const inner = ICONS[name] || "";
    const s = size || 18;
    return `<svg class="icon" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  }
  function catIcon(cat) {
    return cat === "果" ? "apple" : cat === "海" ? "fish" : cat === "肉" ? "beef" : "leaf";
  }

  const state = {
    tab: "market",
    q: "",
    filter: "調查價", // 調查價 | 當季 | 全部
    month: new Date().getMonth() + 1,
    detailId: null,
    unit: "jin", // jin | kg | bunch | piece
    vendor: "",
    list: loadList()
  };

  function today() {
    const d = new Date();
    return { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate(), date: d, dow: d.getDay() };
  }
  function pad(n) { return String(n).padStart(2, "0"); }
  function escapeHtml(s) {
    return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function inSeason(item, month) { return item.months.includes(month); }
  function ntpc(id) { return NTPC.items && NTPC.items[id] ? NTPC.items[id] : null; }
  function moa(id) { return MOA[id] || null; }

  function badgeEl(kind, text) {
    return `<span class="badge ${kind}">${escapeHtml(text)}</span>`;
  }
  function seasonBadge(item, month) {
    return inSeason(item, month)
      ? `<span class="flag in"><i></i>當季</span>`
      : `<span class="flag out"><i></i>非產季</span>`;
  }

  function fmtNum(n) {
    if (n == null || Number.isNaN(n)) return "—";
    return Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100);
  }
  function jinToDisplay(jinPrice, unit) {
    if (jinPrice == null) return null;
    if (unit === "kg") return jinPrice / JIN_TO_KG;
    return jinPrice;
  }
  function vendorToJin(val, unit) {
    const n = Number(val);
    if (!Number.isFinite(n) || n <= 0) return null;
    if (unit === "kg") return n * JIN_TO_KG;
    if (unit === "jin") return n;
    return null; // 把/顆 不換算
  }
  function compare(vendorJin, standard) {
    if (standard == null || vendorJin == null) return null;
    const ratio = vendorJin / standard;
    if (ratio <= 1 - THRESH) return "good";
    if (ratio >= 1 + THRESH) return "dear";
    return "fair";
  }
  function moaTrend(id) {
    const p = moa(id);
    if (!p || !p.latest || !p.avg || !p.avg.price) return null;
    const ratio = p.latest.price / p.avg.price;
    let dir = "flat", label = "持平";
    if (ratio >= 1.05) { dir = "up"; label = "漲"; }
    else if (ratio <= 0.95) { dir = "down"; label = "跌"; }
    return {
      dir, label,
      latest: p.latest.price,
      avg: p.avg.price,
      days: p.avg.days,
      date: p.latest.date,
      market: p.latest.market,
      crop: p.latest.crop
    };
  }
  function fmtDate(isoStr) {
    if (!isoStr) return "";
    const p = isoStr.split("-");
    if (p.length < 3) return isoStr;
    return `${Number(p[1])}月${Number(p[2])}日`;
  }

  function loadList() {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_KEY) || localStorage.getItem("seasonal-food-demo:v1") || "null");
      if (raw && Array.isArray(raw.items)) return raw;
    } catch (_) {}
    return { items: [] };
  }
  function saveList() { localStorage.setItem(LS_KEY, JSON.stringify(state.list)); }
  function addIngredients(ings, dishName) {
    let added = 0;
    for (const ing of ings) {
      const key = ing.itemId || ing.name;
      if (state.list.items.some(x => x.key === key && !x.checked)) continue;
      state.list.items.push({ key, itemId: ing.itemId || null, name: ing.name, qty: ing.qty || "", from: dishName || "", checked: false });
      added++;
    }
    saveList();
    return added;
  }

  function tickClock() {
    const d = new Date();
    const hm = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
    document.querySelectorAll("[data-clock=hm]").forEach(el => { el.textContent = hm; });
  }
  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { el.hidden = true; }, 2200);
  }

  const screens = document.getElementById("screens");
  const tabbar = document.getElementById("tabbar");
  const phone = document.getElementById("app");

  function sourceBlock() {
    const week = NTPC.weekLabel || "（尚未載入）";
    const moaSnap = window.PRICE_SNAP || {};
    const moaRange = moaSnap.windowStart ? `${fmtDate(moaSnap.windowStart)}－${fmtDate(moaSnap.windowEnd)}` : "";
    return `<div class="source-box">
      <h3 class="block-title" style="margin-top:0">資料來源</h3>
      <p><a href="${escapeHtml(NTPC.sourceListUrl || NTPC.sourcePageUrl || '#')}" target="_blank" rel="noopener noreferrer">新北市政府市場處 公有零售市場每週物價調查</a> · ${escapeHtml(week)} · 單位為元／台斤。優先採用中和枋寮市場，若該市場當週無斤價，改用新北每週平均。</p>
      <p><a href="https://data.moa.gov.tw/open_detail.aspx?id=037" target="_blank" rel="noopener noreferrer">農業部 農產品批發市場交易行情</a>${moaRange ? ` · 交易日約 ${escapeHtml(moaRange)}` : ""}，只作為近期批發漲跌趨勢，不用來判斷現場貴不貴。</p>
      <p>挑選、保存和料理是示範內容，依據台灣常見做法整理，不是官方教材。調查價為平均參考，各攤品質不同。</p>
      <p>畫面依 unslop 方法調整。unslop by Damir Sokolovsky（<a href="https://x.com/heydamir" target="_blank" rel="noopener noreferrer">@heydamir</a>），CC BY 4.0。</p>
    </div>`;
  }

  function renderTabs() {
    tabbar.innerHTML = TABS.map(tab => `
      <button type="button" data-tab="${tab.id}" class="${state.tab === tab.id && !state.detailId ? "on" : ""}">
        <span class="ico-wrap">${icon(tab.icon)}</span>
        ${tab.label}
      </button>`).join("");
  }

  function render() {
    phone.classList.remove("is-home");
    renderTabs();
    if (state.detailId) screens.innerHTML = renderDetail(state.detailId);
    else if (state.tab === "list") screens.innerHTML = renderList();
    else if (state.tab === "dishes") screens.innerHTML = renderDishes();
    else screens.innerHTML = renderMarket();
    tickClock();
    if (state.tab === "dishes" && !state.detailId) {
      const on = screens.querySelector(".month-chip.on");
      if (on) on.scrollIntoView({ inline: "center", block: "nearest", behavior: "auto" });
    }
  }

  function listItems() {
    const month = today().m;
    const q = state.q.trim();
    let list = DATA.items.slice();
    if (state.filter === "調查價") list = list.filter(it => ntpc(it.id));
    else if (state.filter === "當季") list = list.filter(it => inSeason(it, month));
    if (q) {
      list = list.filter(it => it.name.includes(q) || (it.aliases || []).some(a => a.includes(q)));
    }
    // 有調查價的排前面
    list.sort((a, b) => Number(!!ntpc(b.id)) - Number(!!ntpc(a.id)));
    return list;
  }

  function priceLine(item) {
    const n = ntpc(item.id);
    if (!n) return "新北調查無此品項";
    if (n.fangliao != null) return `枋寮 ${fmtNum(n.fangliao)} 元／台斤`;
    if (n.avg != null) return `新北均價 ${fmtNum(n.avg)} 元／台斤`;
    return "新北調查無此品項";
  }

  function renderMarket() {
    const t = today();
    const list = listItems();
    const week = NTPC.weekLabel || "";
    const filters = ["調查價", "當季", "全部"];
    return `<section class="screen is-on" aria-label="買菜比價">
      <div class="screen-body">
        <p class="kicker">當季不踩雷</p>
        <h2 class="page-title">帶去菜市場比價</h2>
        <p class="sub">${week} · 標準是新北公有市場調查價<span class="nowrap">（元／台斤）</span></p>
        <div class="demo-banner">貴不貴以中和枋寮為準；沒有枋寮斤價時改看新北平均。調查價是平均參考，各攤品質不同。±15% 內算正常。</div>
        <input class="search" type="search" enterkeyhint="search" placeholder="搜尋菜名，如高麗菜、白帶魚" value="${escapeHtml(state.q)}" data-search>
        <div class="filter-cats">
          ${filters.map(f => `<button type="button" data-filter="${f}" class="${state.filter === f ? "on" : ""}">${f === "調查價" ? "本週有調查" : f}</button>`).join("")}
        </div>
        ${list.length ? list.map(it => {
          const n = ntpc(it.id);
          const tr = moaTrend(it.id);
          return `<button type="button" class="item-row" data-open="${it.id}">
            <span class="ico-box" aria-hidden="true">${icon(catIcon(it.cat))}</span>
            <span class="item-main">
              <span class="item-name">${escapeHtml(it.name)}</span>
              <span class="item-meta">${escapeHtml(priceLine(it))}${tr ? ` · 批發趨勢 ${tr.label}` : ""}</span>
            </span>
            <span class="item-side">
              ${seasonBadge(it, t.m)}
              ${n && n.standard != null ? `<span class="meta">可比價</span>` : `<span class="meta">無比價</span>`}
            </span>
          </button>`;
        }).join("") : `<p class="empty">找不到符合的品項，試試其他名稱或改看「全部」。</p>`}
        ${sourceBlock()}
      </div>
    </section>`;
  }

  function itemById(id) { return DATA.items.find(it => it.id === id) || null; }

  function seasonalIngs(dish, month) {
    return (dish.ingredients || []).filter(ing => {
      const it = itemById(ing.itemId);
      return it && inSeason(it, month) && it.months.length < 12;
    });
  }

  function monthDishes(month) {
    return (DATA.dishes || []).filter(d => d.months && d.months.includes(month));
  }

  function renderDishes() {
    const month = state.month;
    const list = monthDishes(month);
    const isNow = month === today().m;
    const chips = Array.from({ length: 12 }, (_, i) => i + 1).map(m =>
      `<button type="button" class="month-chip ${m === month ? "on" : ""}" data-month="${m}">${m}月</button>`
    ).join("");
    const cards = list.map(d => {
      const seas = seasonalIngs(d, month);
      const ingChips = seas.map(ing => {
        const it = itemById(ing.itemId);
        return `<button type="button" class="ing-chip" data-open="${it.id}">${escapeHtml(it.name)}</button>`;
      }).join("");
      const steps = (d.steps || []).map((s, i) => `<li><span class="sn">${i + 1}</span>${escapeHtml(s)}</li>`).join("");
      return `<article class="dish-card">
        <div class="dish-top">
          <h3>${escapeHtml(d.name)}</h3>
          <div class="pills">
            ${d.lowOil ? `<span class="meta">少油</span>` : ""}
            ${d.time ? `<span class="meta">${escapeHtml(d.time)}</span>` : ""}
          </div>
        </div>
        <p class="ings-label">本月當季食材</p>
        <div class="ing-row">${ingChips || `<span class="muted">本月沒有可對應的當季品項</span>`}</div>
        <ol class="dish-steps">${steps}</ol>
        <button type="button" class="btn" data-add-dish="${d.id}">加入清單</button>
      </article>`;
    }).join("");
    return `<section class="screen is-on" aria-label="當季料理">
      <div class="screen-body">
        <p class="kicker">當季不踩雷 · 示範內容</p>
        <h2 class="page-title">${month}月當季料理</h2>
        <p class="sub">${isNow ? "依本月當季食材來的家常菜。" : "已切換月份，看該月當季食材的家常菜。"}做法簡單，約 6－10 道，部分標示少油。</p>
        <div class="month-bar">
          <button type="button" class="nav-m" data-month-nav="-1" aria-label="上一個月">${icon("chevronLeft", 16)}</button>
          <div class="month-scroll">${chips}</div>
          <button type="button" class="nav-m" data-month-nav="1" aria-label="下一個月">${icon("chevronRight", 16)}</button>
        </div>
        <div class="demo-banner">料理是示範內容，依據台灣常見家常做法整理，不是官方食譜，也不含價格。</div>
        ${cards || `<p class="empty">這個月還沒有整理到的料理。</p>`}
        ${sourceBlock()}
      </div>
    </section>`;
  }

  function renderDetail(id) {

    const item = DATA.items.find(it => it.id === id);
    if (!item) return renderMarket();
    const month = today().m;
    const n = ntpc(id);
    const unit = state.unit;
    const canConvert = unit === "jin" || unit === "kg";
    const unitLabel = unit === "kg" ? "公斤" : unit === "bunch" ? "把" : unit === "piece" ? "顆" : "台斤";

    let priceHtml;
    if (!n) {
      priceHtml = `<div class="price-box">
        <div>${badgeEl("demo", "新北調查無此品項")}</div>
        <p class="cmp">這一週的新北公有市場調查表沒有這一項，所以不判斷划算或偏貴，只提供批發趨勢（若有）和挑法保存。</p>
      </div>`;
    } else {
      const std = n.standard;
      const stdSrc = n.standardSrc;
      const shown = canConvert ? jinToDisplay(std, unit) : std;
      const shownUnit = canConvert && unit === "kg" ? "元／公斤" : "元／台斤";
      const flNote = n.fangliaoNote ? `中和枋寮登記為「${n.fangliaoNote}」，不以盒價或特殊單位換算成斤。` : "";
      const vendorJin = canConvert ? vendorToJin(state.vendor, unit) : null;
      const result = (std != null && vendorJin != null) ? compare(vendorJin, std) : null;
      const resultLabel = result === "good" ? "划算" : result === "dear" ? "偏貴" : result === "fair" ? "正常" : "";
      const resultClass = result === "good" ? "cheap" : result === "dear" ? "dear" : result === "fair" ? "fair" : "";
      let resultBox = "";
      if (!canConvert) {
        resultBox = `<p class="cmp">調查價是每台斤，無法自動換成「${unitLabel}」。請改用每斤或每公斤輸入再比價。</p>`;
      } else if (state.vendor && vendorJin == null) {
        resultBox = `<p class="cmp">請輸入大於 0 的數字。</p>`;
      } else if (result && std != null) {
        const vShow = unit === "kg" ? Number(state.vendor) : vendorJin;
        const diff = ((vendorJin / std) - 1) * 100;
        const diffTxt = `${diff > 0 ? "高" : "低"} ${fmtNum(Math.round(Math.abs(diff) * 10) / 10)}%`;
        resultBox = `<div class="compare-result ${resultClass}">
          ${badgeEl(resultClass, resultLabel)}
          現場 ${fmtNum(vShow)} 元／${unit === "kg" ? "公斤" : "台斤"}，比${escapeHtml(stdSrc)}調查價${diffTxt}。
        </div>`;
      }
      priceHtml = `<div class="price-box">
        <p class="price-src">${escapeHtml(stdSrc || "新北調查")} · ${escapeHtml(NTPC.weekLabel || "")}</p>
        <div class="big">${fmtNum(shown)} <span class="unit">${shownUnit}</span></div>
        ${n.fangliao != null && n.avg != null ? `<p class="cmp">新北每週平均 ${fmtNum(canConvert && unit === "kg" ? n.avg / JIN_TO_KG : n.avg)} ${shownUnit}。</p>` : ""}
        ${n.fangliao == null && n.avg != null ? `<p class="cmp">本週中和枋寮沒有可用的斤價${flNote ? "：" + escapeHtml(flNote) : "，"}改用新北平均。</p>` : ""}
        ${n.fangliao != null && flNote ? `<p class="cmp">${escapeHtml(flNote)}</p>` : ""}
        ${n.notes && n.notes.length ? `<p class="cmp">調查註記：${escapeHtml(n.notes.join(" "))}</p>` : ""}
        <p class="price-note">調查價為平均參考，各攤品質不同。1 台斤 = 0.6 公斤。</p>
        <h4 class="sub-title">現場比價</h4>
        <div class="unit-row">
          ${[["jin","台斤"],["kg","公斤"],["bunch","把"],["piece","顆"]].map(([k,l]) =>
            `<button type="button" class="unit-btn ${unit === k ? "on" : ""}" data-unit="${k}">${l}</button>`).join("")}
        </div>
        <div class="vendor-row">
          <input class="search vendor-input" type="number" inputmode="decimal" min="0" step="1" placeholder="輸入攤販要價（元／${unitLabel}）" value="${escapeHtml(state.vendor)}" data-vendor>
          <span class="unit-tag">元／${unitLabel}</span>
        </div>
        <p class="cmp">比價規則：現場價在調查價 ±15% 以內為正常，低於 15% 為划算，高於 15% 為偏貴。</p>
        ${resultBox}
      </div>`;
    }

    const tr = moaTrend(id);
    let trendHtml = "";
    if (tr) {
      trendHtml = `<div class="tip-box">
        農業部批發近期趨勢：<strong>${tr.label}</strong>
        （${escapeHtml(tr.market)} ${fmtDate(tr.date)} 均價 ${fmtNum(tr.latest)} 元／公斤，相對近 ${tr.days} 日數量加權均價 ${fmtNum(tr.avg)} 元／公斤）。
        這只說明批發漲跌，不是現場貴不貴的標準。
      </div>`;
    } else {
      trendHtml = `<div class="tip-box">這一項目前沒有足夠的農業部批發資料，不顯示漲跌趨勢。</div>`;
    }

    return `<section class="screen is-on" aria-label="${escapeHtml(item.name)}">
      <div class="screen-body">
        <div class="back-row"><button type="button" data-back>${icon("chevronLeft", 16)} 返回</button></div>
        <div class="detail-hero">
          <span class="ico-box" aria-hidden="true">${icon(catIcon(item.cat), 22)}</span>
          <div>
            <h2>${escapeHtml(item.name)}</h2>
            <div class="pills">
              ${badgeEl("cat", CAT_LABEL[item.cat] || item.cat)}
              ${seasonBadge(item, month)}
            </div>
          </div>
        </div>
        ${!inSeason(item, month) ? `<div class="tip-box warn">現在不是產季（示範資料）。非產季可能較貴，或來自進口與冷藏存貨。</div>` : ""}

        <h3 class="block-title">1. 市場價格</h3>
        ${priceHtml}
        <p class="sub-title" style="margin-top:10px">近期批發趨勢</p>
        ${trendHtml}

        <h3 class="block-title">2. 怎麼挑新鮮 · 示範內容</h3>
        <div class="tip-box"><strong>怎麼挑：</strong>${escapeHtml(item.pick)}</div>
        <div class="tip-box" style="margin-top:8px"><strong>避雷：</strong>${escapeHtml(item.avoid)}</div>

        <h3 class="block-title">3. 怎麼保存 · 示範內容</h3>
        <div class="tip-box"><strong>${escapeHtml(item.store.way)}</strong> · ${escapeHtml(item.store.days)}<br>${escapeHtml(item.store.tip)}</div>

        <h3 class="block-title">4. 常見料理方式 · 示範內容</h3>
        <ul class="cook-list">${item.cook.map(c => `<li>${escapeHtml(c)}</li>`).join("")}</ul>

        <button type="button" class="btn" data-add-item="${item.id}">加入買菜清單</button>
        ${sourceBlock()}
      </div>
    </section>`;
  }

  function renderList() {
    const items = state.list.items;
    const left = items.filter(x => !x.checked).length;
    return `<section class="screen is-on" aria-label="買菜清單">
      <div class="screen-body">
        <p class="kicker">只存在這台裝置</p>
        <h2 class="page-title">買菜清單</h2>
        <p class="sub">${items.length ? `共 ${items.length} 項，還有 ${left} 項沒勾。` : "在品項頁或當季料理把要買的加進來，去市場時核對調查價。"}</p>
        ${items.length ? items.map((it, i) => `
          <button type="button" class="check ${it.checked ? "on" : ""}" data-toggle="${i}">
            <span class="box" aria-hidden="true"></span>
            <span>
              <span class="lab">${escapeHtml(it.name)}${it.qty ? ` · ${escapeHtml(it.qty)}` : ""}</span>
              ${it.from ? `<div class="from">來自「${escapeHtml(it.from)}」</div>` : ""}
            </span>
          </button>`).join("") : `<p class="empty">清單還是空的。<br>回到買菜或當季料理，把要買的加進來。</p>`}
        ${items.length ? `<div class="btn-row">
          <button type="button" class="btn ghost" data-clear="checked">清除已勾選</button>
          <button type="button" class="btn ghost" data-clear="all">全部清空</button>
        </div>` : ""}
        ${sourceBlock()}
      </div>
    </section>`;
  }

  document.addEventListener("click", ev => {
    const tabBtn = ev.target.closest("[data-tab]");
    if (tabBtn) {
      state.tab = tabBtn.getAttribute("data-tab");
      state.detailId = null;
      state.vendor = "";
      render();
      return;
    }
    const open = ev.target.closest("[data-open]");
    if (open) {
      state.detailId = open.getAttribute("data-open");
      state.vendor = "";
      state.unit = "jin";
      render();
      return;
    }
    if (ev.target.closest("[data-back]")) {
      state.detailId = null;
      state.vendor = "";
      render();
      return;
    }
    const filter = ev.target.closest("[data-filter]");
    if (filter) {
      state.filter = filter.getAttribute("data-filter");
      render();
      return;
    }
    const unit = ev.target.closest("[data-unit]");
    if (unit) {
      state.unit = unit.getAttribute("data-unit");
      render();
      const input = screens.querySelector("[data-vendor]");
      if (input) input.focus();
      return;
    }
    const monthBtn = ev.target.closest("[data-month]");
    if (monthBtn) {
      state.month = Number(monthBtn.getAttribute("data-month"));
      render();
      return;
    }
    const monthNav = ev.target.closest("[data-month-nav]");
    if (monthNav) {
      const delta = Number(monthNav.getAttribute("data-month-nav"));
      state.month = ((state.month - 1 + delta + 12) % 12) + 1;
      render();
      return;
    }
    const addDish = ev.target.closest("[data-add-dish]");
    if (addDish) {
      ev.preventDefault();
      const dish = (DATA.dishes || []).find(d => d.id === addDish.getAttribute("data-add-dish"));
      if (dish) {
        const n = addIngredients(dish.ingredients || [], dish.name);
        toast(n ? `已加入「${dish.name}」的食材` : "清單裡都已經有了");
      }
      return;
    }
    const addItem = ev.target.closest("[data-add-item]");
    if (addItem) {
      const item = DATA.items.find(it => it.id === addItem.getAttribute("data-add-item"));
      if (item) {
        const n = addIngredients([{ itemId: item.id, name: item.name, qty: "" }], "");
        toast(n ? `已加入「${item.name}」` : "清單裡已經有了");
      }
      return;
    }
    const tog = ev.target.closest("[data-toggle]");
    if (tog) {
      const i = Number(tog.getAttribute("data-toggle"));
      if (state.list.items[i]) {
        state.list.items[i].checked = !state.list.items[i].checked;
        saveList();
        render();
      }
      return;
    }
    const clear = ev.target.closest("[data-clear]");
    if (clear) {
      const mode = clear.getAttribute("data-clear");
      if (mode === "all") state.list.items = [];
      else state.list.items = state.list.items.filter(x => !x.checked);
      saveList();
      render();
    }
  });

  document.addEventListener("input", ev => {
    if (ev.target.matches("[data-search]")) {
      state.q = ev.target.value;
      const start = ev.target.selectionStart;
      screens.innerHTML = renderMarket();
      const input = screens.querySelector("[data-search]");
      if (input) { input.focus(); input.setSelectionRange(start, start); }
    }
    if (ev.target.matches("[data-vendor]")) {
      state.vendor = ev.target.value;
      const start = ev.target.selectionStart;
      const keepUnit = state.unit;
      screens.innerHTML = renderDetail(state.detailId);
      const input = screens.querySelector("[data-vendor]");
      if (input) { input.focus(); try { input.setSelectionRange(start, start); } catch (_) {} }
    }
  });

  render();
  tickClock();
  setInterval(tickClock, 30000);
})();
